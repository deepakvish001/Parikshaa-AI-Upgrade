## Samasya

**Calls time ke order me aati hain. Time `t` par har call ke liye print karo ki ab tak ki kitni calls, ye wali bhi, ka time `t − W + 1` se `t` tak hai.**

```
Input:
6 10
2 5 11 12 15 30

Output:
1
2
3
3
3
1
```

Window 10 seconds lambi hai. 2 wali call akeli hai, aur 5 wali call 2 calls dekhti hai. 11 wali call ki window 2 se 11 tak chalti hai, to 2 wali call abhi bhi ginti hai, aur screen 3 dikhati hai. 12 par window 3 se shuru hoti hai, to 2 wali call chali gayi, par 12 jud gayi: phir bhi 3. 15 par window 6 se shuru hoti hai, to 5 chali gayi: phir 3. 30 par window 21 se shuru hoti hai, to sirf call khud bachti hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Window ke dono ends shaamil hain.** `t` wali call ke liye `t − W + 1` par aayi call ginti hai aur `t` par aayi call bhi ginti hai. `W` seconds ki window me theek `W` alag seconds hain.
- **Sirf ab tak ki calls ginti hain.** Agar ek hi second me 3 calls aayein, to 1st khud ko dekhti hai, 2nd 2 ko, aur 3rd 3 ko. Koi call log me apne baad aane wali calls kabhi nahi ginti.
- **Times kabhi neeche nahi jaate.** `t_1 ≤ t_2 ≤ … ≤ t_n`. Barabar times allowed hain.
- **Jawab kabhi 0 nahi.** Call khud hamesha apni window ke andar hai.
- **Har call 1 line print karti hai.** To output me theek `n` lines hain.

Hal pata nahi, par dhaancha pata hai:

```
read n and W -> for each call: forget the calls that are too old, count the rest -> print
```

> **Note:** "Bahut purani" `t` par depend karta hai, aur `t` sirf badhta hai. To left edge `t − W + 1` sirf right ki taraf khiskta hai. Jo call 1 window se bahar gir gayi wo kabhi kisi baad ki window me wapas nahi aa sakti. Yahi 1 baat is problem ko queue problem bana deti hai.

### Input ke sawaal

- Kitni calls? **1 se 1.2 · 10^5 tak.**
- Times aur window kitne bade? **2 · 10^9 tak.** Har ek 32-bit `int` me aata hai, jiski sabse badi value 2147483647 hai. Par unme se 2 ka sum hamesha nahi aata. Hum is par wapas aayenge, kyunki ye asli jaal hai.
- Kya `W` har time se bada ho sakta hai? **Haan.** Tab `t − W + 1` negative hai, aur ab tak ki har call window ke andar hai.

### Output ke sawaal

- Kitni lines? **Theek `n`**, har call ki 1, order me.
- Number kitna bada ho sakta hai? Zyada se zyada `n`, to jawab ke liye plain `int` theek hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `W = 10`, times `2 5 11 12 15 30` → `1 2 3 3 3 1`.

**Kyun ye example?** 11 wali call ki window theek 2 se shuru hoti hai, aur 2 par ek call hai. Wahi 1 line "`t − W + 1` se" ko "`t − W + 1` ke baad" se alag karti hai. Jo hal 2 wali call gira de wo wahan 3 ki jagah 2 print karta hai. Example ye bhi dikhata hai ki ek baar me 1 call nikalti hai, aur end me saari calls ek saath nikalti hain.

**Example 2:** `W = 1`, times `7 7 7 8 8` → `1 2 3 1 2`.

**Kyun ye example?** Isme sabse chhoti window hai, aur ek hi second me kai calls. 7 wali call ki window bas second 7 hai. Jab tak second 7 me calls aati rehti hain ginti badhti hai, phir second 8 par phir shuru hoti hai. Ye check karta hai ki "ab tak ki calls" gini jaati hain, "us second ki saari calls" nahi.

**Example 3:** `W = 2 · 10^9`, times `1500000000 1900000000 2000000000` → `1 2 3`.

**Kyun ye example?** Window poore log se lambi hai, to har call ginti hai. Saare numbers sabse bade `int` ke paas hain. Jo program sabse purane time aur `W` ko jodta hai use 2147483647 se bada number milta hai, aur `int` me wo number ghoom kar negative value ban jaata hai. Neeche dekhenge ki ye jawab kaise todta hai.

Humne haath se kya kiya? Har nayi call ke liye humne left edge `t − W + 1` nikala. Phir humne yaad rakhi hui **sabse purani** calls dekhi aur jab tak wo edge se pehle thi unhe kaat diya. Hume list ke beech me kabhi nahi dekhna pada, kyunki list time ke order me hai: agar sabse purani yaad rakhi call window ke andar hai, to har nayi call bhi andar hai. Phir humne bacha hua gina.

Observations:

- Calls window se usi order me nikalti hain jisme andar aayi thi: sabse purani pehle.
- Nayi calls hamesha sabse naye end par judti hain.
- To hum 1 end par jodte hain aur doosre end se hataate hain. First in, first out.
- Jawab bas itna hai ki hume ab kitni calls yaad hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Har call ek list me rakho. Har nayi call ke liye har pichhli call dekho aur window ke andar wali gino.

```
calls = empty list
for each call at time t:
    append t to calls
    count = number of x in calls with t - W + 1 <= x <= t
    print count
```

Ye saaf sahi hai, kyunki ye har pair ke liye rule check karta hai. Par ye dheema hai. Call number `i` `i` calls dekhti hai, to total lagbhag `n · n / 2` hai. `n = 1.2 · 10^5` ke saath ye lagbhag 7.2 · 10^9 steps hain.

Ek smart version sabse nayi call se peeche chalta hai aur pehli bahut purani call par ruk jaata hai. Window chhoti ho to ye kaafi tez hai. Par jab `W` poore log ko cover kare, to kuch bhi kabhi bahut purana nahi hota, to har call phir bhi poora peeche tak chalti hai. Ek hi second me 1.2 · 10^5 calls wale test par us C++ program ka hamara timing lagbhag 3 seconds tha, 1 second ki limit ke saamne. Dikkat ye hai ki hum wahi calls baar baar ginte rehte hain.

### Optimal

Hamare haathon ne isse behtar kiya. Unhone sirf current window ki calls yaad rakhi, purani front se hataayi, aur nayi back par jodi. Ye **queue** hai: first in, first out.

```
q = empty queue
for each call at time t:
    push t at the back of q
    low = t - W + 1
    while the front of q is less than low: pop the front
    print the size of q
```

Ye sahi kyun hai? Hum har call ke baad 1 rule sach rakhte hain: "queue me theek wahi ab tak ki calls hain jinka time kam se kam current `low` hai, time ke order me". Nayi call push karna sahi hai, kyunki hamesha `t ≥ low`. Front se pop karna sahi hai, kyunki front sabse purani call hai, aur agar wo `low` se neeche hai, to wo is window se aur har baad ki window se bahar hai, kyunki `low` kabhi neeche nahi jaata. Jaise hi front kam se kam `low` ho, hum ruk jaate hain. Front ke peeche ki har call kam se kam utni hi nayi hai, to wo bhi andar hai. To queue ka size hi jawab hai.

Ye tez kyun hai? Poore run me 1 call ko dekho. Wo ek baar push hoti hai. Wo zyada se zyada ek baar pop hoti hai, aur uske baad hamesha ke liye chali jaati hai. To saare loops ke saare pops milakar zyada se zyada `n` hain. `while` loop 1 line ke liye kai calls pop kar sakta hai, par tab baad ki lines kam pop karti hain. Poora run O(n) hai. Is tarah ke argument ko **amortised** cost kehte hain: kuch steps mehenge hain, par total chhota hai.

"Pehle push, phir pop" wale order ka ek achha side effect hai. Nayi call queue me hai, aur wo apni window ke liye kabhi bahut purani nahi. To loop hamesha queue khaali hone se pehle ruk jaata hai, aur hum kabhi khaali queue ka front nahi dekhte.

Ab lalchane wali chook. "Front bahut purana hai" ka rule `front < t − W + 1` hai. `front <= t − W + 1` type kar dena bahut aasaan hai. Ise Example 1 me 11 wali call par try karo. Edge `11 − 10 + 1 = 2` hai. Front 2 hai, aur `2 <= 2` sach hai, to 2 wali call pop ho jaati hai. Screen 2 calls dikhati hai. **Lekin ye galat jawab deta hai!** 2 se 11 tak ki window me second 2 shaamil hai, to sahi jawab 3 hai. Jab window ke dono ends shaamil hon, to left edge **par** wali call rehti hai.

> **Note:** Window loop likhne se pehle window ko interval ki tarah likho aur kaagaz par uske 2 ends test karo. Yahan window `[t − W + 1, t]` hai: `t − W + 1` wali call rehti hai aur `t − W` wali jaati hai. To pop condition `front < t − W + 1` hai, jo `front <= t − W` jaisi hi hai.

Ab 2nd jaal, overflow ke baare me. "Bahut purana" likhne ke 2 tareeke hain jo maths me barabar hain:

- `front < t − W + 1`
- `front + W <= t`

32-bit `int` me ye barabar nahi. 1st form me sabse chhoti value `t − W + 1 ≥ 1 − 2 · 10^9 + 1 = −1999999998` hai, aur sabse badi `t ≤ 2 · 10^9`. Dono aate hain, kyunki `int` −2147483648 se 2147483647 tak rakhta hai. 2nd form me `front + W` `2 · 10^9 + 2 · 10^9 = 4 · 10^9` jitna bada ho sakta hai. Wo nahi aata. Example 3 me front 1500000000 hai aur `W` 2000000000 hai. Unka sum 3500000000 hai, jo Java `int` me ghoom kar −794967296 ban jaata hai. Wo `<= t` hai, to program window ke andar ki call bahar phenk deta hai, nayi call ko bhi. Ye Example 3 ki saari 3 calls ke liye 0 print karta hai, jahan jawab 1, 2 aur 3 hain.

> **Note:** C++ me signed overflow undefined behaviour hai, to compiler tumhare checks hata bhi sakta hai. Java me sum chupchaap ghoom jaata hai. Dono languages me, ya to formula ki har value type ki range me rakho, jaise yahan `t − W + 1` karta hai, ya sum 64 bits me karo: C++ me `(long long)front + W`, Java me `(long) front + w`.

Ab har language ko dhyaan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `queue<int>`.** Calls hain `push(t)`, `front()`, `pop()` aur `size()`. `stack` ki tarah `queue::pop()` bhi `void` return karta hai, to value chahiye to pehle `front()` padho. Khaali queue par `front()` undefined behaviour hai. Hamare loop me aisa nahi ho sakta, kyunki nayi call hamesha andar hai. `queue` ek adapter hai: default me ye values ek `deque<int>` me rakhta hai aur sirf wahi 2 ends use karne deta hai jo queue ko chahiye. Hum seedha `deque<int>` bhi `push_back`, `front` aur `pop_front` ke saath use kar sakte the, par `queue` wahi kehta hai jo hamara matlab hai aur hume beech ko chhoone se rokta hai.

**Java: `ArrayDeque<Integer>` queue ki tarah.** Java me ek `Queue` interface hai, aur `ArrayDeque` uski tez array-based class hai. Calls ki 2 families hain, aur wo sirf failure par alag hain:

- `offer`, `poll` aur `peek` ek special value return karte hain: khaali queue par `poll()` aur `peek()` `null` return karte hain.
- `add`, `remove` aur `element` iski jagah exception throw karte hain.

Reference saaf deque naam `offerLast`, `peekFirst` aur `pollFirst` use karta hai. Kyunki `peekFirst()` ek `Integer` return karta hai, comparison `q.peekFirst() < low` use unbox karta hai. Khaali queue par ye `null` ko unbox karna hoga, yaani `NullPointerException`. Phir se, pehle push karna queue ko non-empty rakhta hai. `ArrayDeque` khud `null` bhi mana karta hai: `offer(null)` throw karta hai, aur theek isiliye `poll()` "khaali" ke matlab ke liye `null` use kar sakta hai. `LinkedList` bhi `Queue` ki tarah kaam karti hai, par wo har element ke liye ek node banati hai aur dheemi hai, to `ArrayDeque` ko prefer karo.

Java reference `DataInputStream` par ek chhote haath se likhe reader se numbers padhta hai, kyunki input me 1 line par 1.2 · 10^5 tak numbers hain, aur ek bahut lambi line ko `StringTokenizer` se todna dheema hai.

**Python: `collections.deque`.** `append` back par jodta hai, `q[0]` front hai, aur `popleft()` use O(1) me hataata hai. Plain list ke saath `pop(0)` use mat karo. Wo har bache element ko 1 jagah left khiskata hai, to har pop O(n) hai aur poora run O(n^2) ban sakta hai.

**JavaScript: ek array aur ek head index.** JavaScript me deque nahi, aur `arr.shift()` usi wajah se O(n) ho sakta hai jaise `pop(0)`. To reference kabhi kuch nahi hataata. Wo saare times ek array me rakhta hai aur iski jagah ek index `head` aage badhata hai. Jawab `i − head + 1` hai. 2 · 10^9 tak ke times plain numbers me exact hain, jo 2^53 tak exact hote hain.

**C: wahi array aur head index**, times ke liye `long long` ke saath taaki edge formula har form me safe rahe.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya purani calls pop hone se **pehle** nayi call push hoti hai?
- Kya loop `front < t − W + 1` hone tak pop karta hai, strict `<` ke saath?
- Kya formula ki har value tumhare type me aati hai?
- Kya jawab pops ke baad liya gaya queue ka size hai?
- Kya queue khaali hone par kabhi nahi padhi jaati?
- Kya har jawab 1 output buffer me judta hai jo ek baar print hota hai?

[[code-tabs]]

C++ aur Java code me loop ke andar wahi 3 lines hain: naya time push karo, front `low` se neeche ho tab tak pop karo, size jodo. C++ me `ios::sync_with_stdio(false)` ke saath `cin` numbers tez padhta hai, aur jawab 1 `string` me jaate hain. Java me custom `nextInt` byte stream se seedhe digits padhta hai, aur `StringBuilder` 1 `print` ke liye output jamaa karta hai. Python version `collections.deque` use karta hai aur har line list `out` me jamaa karta hai.

## Jaancho aur seekho

Chalo code ko ek chhote log par chalaate hain, seconds 1, 3, 5 aur 9 par 4 calls `W = 5` ke saath, aur har step ke baad queue dekhte hain.

[[visual:helpline-dry-run]]

1 wali call khaali queue me judti hai, aur uski window `[−3, 1]` use rakhti hai: screen 1 dikhati hai. 3 wali call judti hai, aur window `[−1, 3]` dono ko rakhti hai: 2. 5 wali call judti hai, aur window `[1, 5]` hai. Front 1 hai, jo 1 se neeche nahi, to wo rehti hai: 3. 9 wali call judti hai, aur window `[5, 9]` hai. Front 1 5 se neeche hai, to wo nikalti hai. Naya front 3 bhi 5 se neeche hai, to wo bhi nikalti hai. Ab front 5 hai, jo andar hai, to hum ruk jaate hain: 2. Output 1, 2, 3, 2 hai.

**Time complexity:** O(n). Har call ek baar push hoti hai aur zyada se zyada ek baar pop, aur har operation O(1) hai. Padhna aur print karna bhi O(n) hai.

**Space complexity:** worst case me O(n), jab window har call rakhti hai.

Dilchasp observations:

- **Sorted times par sliding window ek queue hai.** Naye items 1 end par judte hain aur purane doosre se nikalte hain.
- **`while` loop ki keemat poore run par baant jaati hai.** 1 line kai calls pop kar sakti hai, par har call sirf ek baar pop hoti hai.
- **Maths me barabar code me barabar nahi.** Jab sum overflow ho, to `front < t − W + 1` aur `front + W <= t` alag nateeje dete hain.
- **Pehle push, phir pop.** Ye queue ko non-empty rakhta hai, to bhoolne ke liye koi khaali-queue case nahi.

Humne kaise test kiya:

- Brute force ne, jo har pichhli call ginta hai, har chhota test check kiya.
- Theek left edge par calls wale tests, `W − 1`, `W` aur `W + 1` ke gaps par, `<=` wali chook pakadte hain.
- Jin tests me 1.2 · 10^5 calls 1 second share karti hain aur `W = 2 · 10^9` hai, wo peeche chalne wale hal ko lagbhag 3 seconds lagwaate hain.
- 2 · 10^9 ke paas times aur 2 · 10^9 ke paas `W` wale tests `int` me `front + W` pakadte hain.
- `W = 1` wale aur `W` se lambe gaps wale tests check karte hain ki queue sirf nayi call tak sikud sakti hai.

Aam galtiyan:

- Pop condition me `<=` use karke left edge wali call gira dena.
- 32-bit `int` me condition ko `front + W <= t` likhna.
- Push se pehle pop karna, aur phir khaali queue ka front padhna.
- Hot loop me Python me `list.pop(0)` ya JavaScript me `shift()` use karna.
- Har call ke liye poori window dobara ginna.
- Jahan `ArrayDeque` tez hai wahan `java.util.Stack` ya `LinkedList` use karna.

Is chapter ke related problems: `ticket-counter-queue` (ek seedhi first-in, first-out line) aur `bracket-depth-check` (doosra basic container, stack, jahan sabse naya item pehle nikalta hai).

Interview follow-ups:

- **Times sorted hain. Kya bina queue ke jawab de sakte hain?** Haan. Saare times ek array me rakho. Call `i` ke liye binary search pehla index `j` dhoondhta hai jiska time kam se kam `t − W + 1` hai, aur jawab `i − j + 1` hai. Ye har call O(log n) hai, to kul O(n log n). Queue average me har call O(1) hai, aur wo purani calls bhool sakti hai, to wo kam memory ke saath ek kabhi na khatam hone wali stream par bhi kaam karti hai.
- **Agar har call ka ek weight ho, jaise minutes me uski length, aur screen total weight dikhaye to?** Ek running `sum` rakho. Push par weight jodo aur pop par ghatao. Queue ab time aur weight ke pairs rakhti hai, aur weights bade hon to sum ko 64 bits chahiye.
- **Agar screen window me bachi sabse purani call bhi dikhaye to?** Wo bas `front()` hai, pehle se haath me.
- **Agar times order se bahar aa sakein to?** Tab koi call front se purani ho sakti hai, aur queue wala idea toot jaata hai. Ho sake to pehle sort karo, ya times ko C++ `multiset` ya Java `TreeMap` jaisi ordered structure me rakho aur range gino.

**Revision card:** order me aane wale times par window `[t − W + 1, t]` ke liye ek queue rakho (C++ `queue<int>`, Java `ArrayDeque<Integer>`, Python `deque`). Naya time push karo, front ko pop karo jab tak wo `t − W + 1` se neeche hai, aur size print karo. Ye kul O(n) hai, kyunki har time ek baar aata aur jaata hai. `<` se pop karo, `<=` se nahi, aur test ko kabhi 32-bit `int` me `front + W <= t` mat likho.

**Jab purane items sirf usi order me nikalte hain jisme aaye the, to unhe queue me rakho aur har ek ko theek ek baar nikalne do.**
