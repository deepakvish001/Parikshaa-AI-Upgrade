## Samasya

**Badges ki ek queue ko 4 commands ke saath chalao: `R k` front badge ko `k` baar peeche bhejta hai, `F` front print karta hai, `D` front print karke hataata hai, aur `A x` peeche `x` jodta hai. Khaali queue par `F` ya `D` ke liye `EMPTY` print karo.**

```
Input:
4 10
7 3 9 5
F
R 2
F
D
R 5
F
A 8
R 999999999999999997
D
F

Output:
7
9
9
3
5
7
```

Roster 7 3 9 5 se shuru hoti hai, to 1st `F` 7 print karta hai. `R 2` ke baad wo 9 5 7 3 hai, aur `F` 9 print karta hai. `D` 9 print karta hai aur us guard ko ghar bhejta hai. 3 guards par `R 5` roster ko 3 5 7 bana deta hai, to `F` 3 print karta hai. Guard 8 peeche judta hai. Bada rotation 1 move ke barabar hai, to roster 5 7 8 3 banti hai. `D` 5 print karta hai, aur aakhri `F` 7.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Roster ek queue hai.** Guards front se nikalte hain (`D`) aur peeche judte hain (`A`). Yahi first in, first out hai.
- **Ek raat front guard ko peeche bhejti hai.** Baaki guards apna order rakhte hain. To `R k` matlab "front uthao aur peeche rakho", `k` baar.
- **`k` 10^18 jitna bada ho sakta hai.** Koi 10^18 moves nahi kar sakta. Hume shortcut dhoondhna hoga.
- **Size badalta hai.** `D` ek guard hataata hai aur `A` ek jodta hai. To same `k` alag pal par alag matlab rakh sakta hai.
- **Roster khaali ho sakti hai.** Tab `R` kuch nahi karta, aur `F` aur `D` `EMPTY` print karte hain.

Hal pata nahi, par dhaancha pata hai:

```
read the roster into a queue -> for each command: turn, read, remove or add -> print the collected lines
```

> **Note:** `k` 10^18 tak jaata hai. 32-bit `int` zyada se zyada 2147483647 rakhta hai, lagbhag 2 · 10^9. To `k` 64-bit number hona chahiye: C++ me `long long`, Java me `long`. JavaScript me plain `Number` sirf 2^53 tak, lagbhag 9 · 10^15 tak, exact hai, isliye JavaScript reference `k` ko `BigInt` ki tarah padhta hai.

### Input ke sawaal

- Shuru me kitne guards? **1 se 1000 tak.**
- Kitne commands? **1 se 10^5 tak.**
- `k` kitna bada? **0 se 10^18 tak.** Isko 64 bits chahiye.
- Kisi bhi pal roster kitni badi? **0 se 1000 tak.** Ye kam se kam 1 se shuru hoti hai, `D` ise khaali kar sakta hai, aur `A` ise kabhi 1000 ke paar nahi le jaata.

### Output ke sawaal

- Kitni lines? **Har `F` aur har `D` ki 1.** `R` aur `A` kuch print nahi karte.
- Line par kya hai? **Ek badge, ya shabd `EMPTY`.**

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** roster `7 3 9 5` upar ke 10 commands ke saath → `7 9 9 3 5 7`.

**Kyun ye example?** Isme har command hai. Isme size se bada rotation hai (3 guards par `R 5`) aur ek bahut bada rotation (`R 999999999999999997`). Aur 2 rotations ke beech ek guard nikalta hai, to size pehle 4, phir 3, phir dobara 4 hai.

**Example 2:** roster `42` ke saath `R 999999999999999999`, `D`, `R 7`, `F`, `D`, `A 6`, `R 3`, `F` → `42 EMPTY EMPTY 6`.

**Kyun ye example?** 1 guard ke saath har rotation kuch nahi badalta. `D` ke baad roster khaali hai. Phir `R 7` ko kuch nahi karna chahiye, aur `F` aur `D` ko crash hone ke bajaay `EMPTY` print karna chahiye. Baad me naya guard judta hai, aur roster phir chalti hai.

**Example 3:** roster `10 20 30` ke saath `R 0`, `F`, `R 4000000000`, `F`, `D` → `10 20 20`.

**Kyun ye example?** `R 0` ek asli command hai jo kisi ko nahi hilata. Aur 4000000000 utna bada hai jitna 32-bit `int` nahi rakh sakta. Jo program `k` ko `int` me padhe, use yahan alag number milta hai.

Example 1 me humne haath se kya kiya? `R 2` ke liye humne 7 ko peeche bheja, phir 3 ko. Chhote `k` ke liye ye theek hai. Ab `R 5` dekho. Uske theek pehle roster 5 7 3 hai. 5 ko peeche bhejo: 7 3 5. 7 ko: 3 5 7. 3 ko: 5 7 3. 3 moves ke baad roster wapas wahin hai jahan se shuru hui thi! To agle 2 moves asli kaam karte hain: 7 3 5, phir 3 5 7. Chhote me, 5 moves 5 − 3 = 2 moves ke barabar hain.

Observations:

- **`size` moves roster ko wapas shuru par le aate hain.** Har guard ek baar peeche jaata hai, usi order me.
- To `k` moves `k % size` moves ke barabar hain. `size` moves ke saare poore round chhode ja sakte hain.
- `k % size` `size` se chhota hai, aur size zyada se zyada 1000 hai. To har `R` ko 1000 se kam moves chahiye, chahe `k` 10^18 ho.
- Baaki har command sirf front ya back ko chhoota hai. Queue ye O(1) me karti hai.

Chalo Example 1 ka bada `k` jaanchte hain. Us pal 4 guards hain. 10^18 4 se poora bhaag hota hai, kyunki 100 4 se bhaag hota hai. To 999999999999999997 = 10^18 − 3 ko 4 se bhaag dene par 4 − 3 = 1 bachta hai. Ek move: 3 5 7 8 ban jaata hai 5 7 8 3. Ye output se milta hai.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Theek wahi karo jo kahani kehti hai: `R k` ke liye front guard ko peeche bhejo, `k` baar.

```
for each command:
    R k:  repeat k times: x = front; remove front; add x at back
    F:    print front, or EMPTY
    D:    print front and remove it, or EMPTY
    A x:  add x at back
```

Ye saaf sahi hai. Har move O(1) hai. Par ek akela `R 1000000000000000000` 10^18 moves maangta hai. 10^9 moves per second par bhi ye 30 saal se zyada hai. Humne ye code C++ me samples par chalaya, aur ye ek bhi khatam nahi hua, kyunki sample 1 me hi bada `k` hai.

Ab lalchaane wala galat raasta. Humne trick `k % size` dhoondh li, aur statement hume `n` deta hai, shuru ka size. To hum har `R` par `m = k % n` nikaalte hain aur aage badhte hain. Sample 1 chalao. `R 2` matlab 2 % 4 = 2 moves: 9 5 7 3, sahi. `D` 9 hataata hai: 5 7 3. Ab `R 5`. Code 5 % 4 = 1 nikaalta hai, to 1 move karta hai: 7 3 5. Agla `F` 7 print karta hai. **Lekin ye galat jawab deta hai!** Us pal roster me 3 guards hain, 4 nahi. Sahi ginti 5 % 3 = 2 moves hai, jo 3 5 7 deti hai, aur `F` ko 3 print karna chahiye. Poora round `size` moves ka hai, us size ke liye jo roster ka abhi hai. Jab guard nikalta ya judta hai, round ki lambai bhi saath me badalti hai.

Yahi wajah ek 2nd idea ko bhi maar deti hai: "saare `k` jod do aur aakhir me ek baar ghumao". Ye tabhi chalta hai jab rotations ke beech kuch na ho. Yahan `F` aur `D` beech me front padhte hain, aur `D` aur `A` size badalte hain. To har `R` apne pal par karna hoga, roster par jaisi wo us pal hai.

> **Note:** `k % size` me size wo hai jo `R` aate waqt hai, `n` nahi. Sample 1 me same tarah ka rotation pehle mod 4, phir mod 3, phir dobara mod 4 liya jaata hai. Jab queue badh aur ghat sakti ho, to har rotation ke liye `n` lena aam galti hai.

1 aur jaal hai: khaali roster. Agar har guard chala gaya, to size 0 hai, aur `k % 0` zero se bhaag hai. Java me size 0 ke saath `k % dq.size()` `ArithmeticException: / by zero` phenkta hai, aur program runtime error ke saath ruk jaata hai. C++ me ye undefined behaviour hai, jo aksar program crash kar deta hai. Statement kehta hai ki khaali roster par `R` kuch nahi karta, to hum pehle khaali roster jaanchte hain aur rotation chhod dete hain.

### Optimal

Roster ko double-ended queue me rakho. Har command ke liye:

```
R k:  if the roster is not empty:
          m = k % size
          move the front to the back, m times
F:    print the front, or EMPTY if the roster is empty
D:    print the front and remove it, or EMPTY if the roster is empty
A x:  add x at the back
```

Ye sahi kyun hai? Har command ke baad container me theek roster hai, order me. `F`, `D` aur `A` seedhe queue operations hain. Aur `R k` wahi roster deta hai jo `k` akele moves dete, kyunki `size` moves ka har block kuch nahi badalta. To `m = k % size` moves kaafi hain, aur ye theek wahi moves hain jo poore rounds ke baad bachte hain.

Ye kitna tez hai? Har `R` `m < size ≤ 1000` moves karta hai, aur har move O(1) hai. 10^5 commands ke saath ye zyada se zyada lagbhag 10^8 simple steps hain.

Hum ise aadha kar sakte hain. Front ko `m` baar peeche bhejna wahi roster deta hai jo back ko `size − m` baar aage laana. 4 guards aur `m = 3` se jaancho: 1 2 3 4 → front se peeche 3 moves → 4 1 2 3. Aur peeche se aage 1 move: 4 1 2 3. Same. To references chhota raasta chunte hain: `m ≤ size − m` ho to front se peeche `m` moves, warna peeche se aage `size − m` moves. Ab har `R` zyada se zyada `size / 2`, yaani zyada se zyada 500 moves leta hai, aur 10^5 commands zyada se zyada 5 · 10^7 steps. Yahan plain queue nahi, deque lene ki yahi wajah hai: deque dono ends par push aur pop kar sakta hai.

Ab har language ko dhyaan se dekhte hain, kyunki ye chapter library ko achhe se use karne ke baare me hai.

**C++: `deque<int>`.** `dq.front()` front padhta hai aur `dq.back()` back. `dq.push_back(x)` aur `dq.push_front(x)` jodte hain. `dq.pop_front()` aur `dq.pop_back()` hataate hain, aur ye `void` lautate hain. To tum `int x = dq.pop_front();` nahi likh sakte. Ye compile nahi hota. Pehle padho, phir hatao:

```
dq.push_back(dq.front());   // copy the front to the back
dq.pop_front();             // then remove the old front
```

`D` ke liye bhi yahi jodi hai: `int x = dq.front(); dq.pop_front();`. Khaali deque par `front()` ya `pop_front()` bulana undefined behaviour hai, isliye har `F` aur `D` pehle `dq.empty()` jaanchta hai. `std::queue<int>` bhi `F`, `D` aur `A` ke liye, aur front se peeche rotations ke liye chalega, par usme `push_front` nahi hai, to wo chhota raasta nahi le sakta.

**Java: `ArrayDeque<Integer>`.** `addLast(x)` aur `addFirst(x)` jodte hain. `pollFirst()` aur `pollLast()` element hataate aur lautate hain. `peekFirst()` front ko bina hataaye padhta hai. Rotation ka ek step 1 line hai: `dq.addLast(dq.pollFirst())`. Khaali deque par `pollFirst()` aur `peekFirst()` exception nahi phenkte; ye `null` lautate hain. Agar tum wo `null` output me jod do, to line `EMPTY` ki jagah `null` kehti hai. Isliye reference har `F` aur `D` se pehle `dq.isEmpty()` jaanchta hai. Inke bhai `removeFirst()` aur `getFirst()` khaali deque par iske bajaay `NoSuchElementException` phenkte hain.

> **Note:** Java me `ArrayDeque` `null` elements nahi leta: `addLast(null)` `NullPointerException` phenkta hai. Isiliye `pollFirst()` `null` ko "khaali" ke matlab me use kar sakta hai. `LinkedList` bhi `Deque` implement karta hai, par `ArrayDeque` tez hai, kyunki ye elements 1 array me rakhta hai, har element ke liye 1 node nahi.

**Python: `collections.deque`.** `popleft()` aur `append()` O(1) hain, aur `dq.rotate(-m)` pehle `m` elements ko 1 call me peeche bhejta hai. Negative argument left ghumata hai, jo hamari disha hai. Andar se `rotate` bhi chhota raasta leta hai. Plain list yahan dheemi hogi: `list.pop(0)` baaki har element ko khiskaata hai, to ye O(size) hai.

**C aur JavaScript: ring buffer.** Dono languages me deque nahi hai. Roster me kabhi 1000 se zyada badges nahi hote, to dono references 1024 slots ka fixed array, ek `head` index aur ek `size` rakhte hain. Front `ring[head]` hai. Front ko peeche bhejna use slot `(head + size) % 1024` me copy karta hai aur `head` ko 1 step aage. Back ko aage laana `head` ko 1 step peeche karta hai aur aakhri badge wahan copy karta hai. Dono O(1) hain.

Agar koi `k` ko 32-bit `int` me padhe to? C++ me reader number 64 bits me banata hai aur phir cast sirf neeche ke 32 bits rakhta hai. Sample 1 lo: 999999999999999997 ban jaata hai −1486618627. C++ me negative number ka remainder negative hota hai: `−1486618627 % 4 = −3`. Loop ek baar bhi nahi chalta, to roster nahi hilti. Phir program wahan 3 print karta hai jahan jawab 5 hai. Niyam: 10^18 tak ki value padhte hi pal se `long long` ya `long` me rehti hai.

## Code likho

Agar plan saaf hai to code chhota hai. Pehle sanity checks:

- Kya `k` 64-bit variable (`long long`, `long`, `BigInt`) me padha gaya?
- Kya khaali roster par rotation kisi bhi `% size` se pehle chhoda gaya?
- Kya size abhi ka size hai, `n` nahi?
- C++ me, kya `pop_front()` se pehle front padha gaya?
- Java me, kya `peekFirst()` aur `pollFirst()` se pehle `isEmpty()` jaancha gaya, taaki koi `null` print na ho?
- Kya output 1 string me jama karke ek baar print hua?

[[code-tabs]]

C++ aur Java code ke wahi 3 hisse hain: padho, commands chalao, print karo. C++ me reader poora input 1 `fread` se leta hai. Wo command ka letter padhta hai, aur `R` aur `A` ke liye 1 number bhi, jo `long long` me banta hai. Lines 1 `string` me jaati hain jo 1 `fwrite` se likhi jaati hai. Java me `DataInputStream` bytes padhta hai aur har number `long` me banata hai, aur `StringBuilder` 1 `print` ke liye lines jama karta hai. Dono me rotation pehle `m = k % size` nikaalta hai, phir chhoti disha chunta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalate hain aur roster dekhte hain.

[[visual:roster-dry-run]]

1st `F` 7 print karta hai. `R 2`: 2 % 4 = 2, to roster 2 steps ghoomti hai aur 9 5 7 3 banti hai. `F` 9 print karta hai. `D` 9 print karta hai aur 5 7 3 chhodta hai. `R 5`: 5 % 3 = 2, to ye 3 5 7 banti hai, aur `F` 3 print karta hai. `A 8` se 3 5 7 8. `R 999999999999999997`: mod 4 remainder 1 hai, to 1 step: 5 7 8 3. `D` 5 print karta hai aur 7 8 3 chhodta hai. Aakhri `F` 7 print karta hai. Output 7 9 9 3 5 7 hai.

**Time complexity:** O(q · S), jahan S ≤ 1000 roster ka sabse bada size hai. Har `R` zyada se zyada `S / 2` moves karta hai, har ek O(1) me. `F`, `D` aur `A` O(1) hain. Yahan ke numbers ke saath ye zyada se zyada 5 · 10^7 moves hain.

**Space complexity:** roster ke liye O(S), plus output ke liye O(q).

Dilchasp observations:

- **Poora round kuch nahi badalta.** Isiliye `k % size` chalta hai, aur bade `k` ki poori trick yahi hai.
- **Size ek hilta hua nishaana hai.** Har `R` ko apne pal ke size se chhota karna hota hai.
- **`% size` me zero se bhaag chhupa hai.** Container ke size se kisi bhi modulo se pehle khaali check chahiye.
- **Jab chhota raasta ulta ho, to deque queue se behtar hai.** Dono ends O(1) hain.

Humne kaise test kiya:

- Brute force, jo Python list par `k % size` akele moves karta hai, ne har chhota test jaancha.
- Har sample me aisa `k` hai jo literal loop khatam nahi kar sakta, jo "`k` moves karo" ko pakadta hai.
- 2^31 ke paas, 2^32 + 1 par aur 10^18 tak ke `k` wale tests 32-bit `k` pakadte hain.
- Jin tests me har guard nikal jaata hai aur phir `R` aata hai, wo zero se bhaag pakadte hain.
- 1000 guards aur aadhe size ke rotations wale tests utne moves dete hain jitne ek sahi program sabse zyada karta hai.

Aam galtiyan:

- `k % size` ke bina guards ko `k` baar hilaana.
- `k` ko `int` me, ya JavaScript `Number` me padhna.
- Abhi ke size ki jagah shuru ke size se `k % n` lena.
- Roster khaali nahi hai ye jaanchne se pehle `k % size` nikaalna.
- C++ me `int x = dq.pop_front();` likhna, ya Java me `pollFirst()` ka `null` print karna.

Is chapter ke related problems: `ticket-counter-queue` (joins aur serves wali plain FIFO queue) aur `two-end-deck` (dono ends par kaam karne wala deque).

Interview follow-ups:

- **Agar `R` ulta bhi ghuma sake, peeche se aage?** Right me `k` ghumana left me `size − (k % size)` ghumana hai. Chhota karo, phir wahi code.
- **Agar roster me 10^5 guards aur 10^5 rotations hon?** Tab har `R` par `size / 2` moves bhi bahut zyada hain: lagbhag 5 · 10^9. Agar guards sirf ghoomte hain (na `D`, na `A`), to badges ek array me aur 1 offset rakho: front index `offset` par hai, aur `R k` hai `offset = (offset + k) % size`, jo O(1) hai. Removals ke saath tumhe aisi structure chahiye jo i-th element jaldi dhoondhe, jo course me baad me aati hai.
- **Agar bahut saare `R` commands lagataar aayein?** Jab tak beech me koi `D` ya `A` na aaye, unke `k` mod size jodo, aur ek baar ghumao. Jod 10^18 ke paar ja sakta hai, to jodne se pehle har `k` ko mod size chhota karo.
- **Agar har command ke baad poori roster print karni ho?** Ye har command par O(size) hai, to output khud hi limit ban jaata hai.

**Revision card:** `R k` (front se peeche `k` baar, `k` 10^18 tak), `F`, `D` aur `A x` wali queue: C++ `deque` ya Java `ArrayDeque` lo. Khaali na ho aisi roster par har `R` par `k % size` moves karo, ya jab chhota ho to peeche se aage `size − (k % size)` moves. C++ me `pop_front()` se pehle `front()` padho; Java me khaali par `pollFirst()` `null` deta hai. O(q · S). Jaal: `k` akele moves kabhi khatam nahi hote, `int` `k` kat jaata hai, aur `k % 0` crash karta hai.

**Rotation ko queue ke abhi ke size se chhota karo, bhaag dene se pehle khaali queue jaancho, aur moves deque ke 2 ends par hone do.**
