## Samasya

**Log person 1 ke neeche ek tree banate hain. Call milne par har person apne juniors ko badhte order me call karti hai, aur har junior agle junior ki call se pehle apni poori chain khatam karti hai. Recursion ki jagah apne stack se calls ka order print karo.**

```text
Input          Output
6              1 2 4 5 3 6
1 1 2 2 3
```

Seniors ye hain: 1 ke neeche 2 aur 3, 2 ke neeche 4 aur 5, 3 ke neeche 6. Person 1 2 ko call karti hai; 2 4 aur 5 ko call karti hai; tabhi 1 3 ko call karti hai, aur 3 6 ko.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan ye hain: "juniors kis order me call hote hain?" (badhte numbers), "kya junior pehle apni poori chain khatam karti hai?" (haan), aur "chain kitni gehri ho sakti hai?" (`10^5` tak, jo tay karta hai ki hum ise kaise likhein).

Chalo statement ko uske **key hisson** me todte hain:

- Log ek **tree** banate hain: har ek ka ek senior, aur sab person 1 tak le jaate hain, jo **root** hai.
- Kisi person ke juniors tree me uske **children** hain. Wo apne numbers ke **badhte order** me call hote hain.
- "Agle junior se pehle poori chain khatam karo" ka matlab: **jitna gehra ho sake pehle wahan jao**. Is order ko **preorder** kehte hain: ek person, phir uske pehle child ke neeche sab kuch, phir doosre child ke neeche sab kuch, aur aise hi.
- Jawab **unique** hai: badhte order ka niyam har chunaav tay karta hai.
- Tree `10^5` logon ki ek akeli **chain** ho sakta hai.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<int> callOrder(int n, const vector<vector<int>>& kids) {
    // kids[v] = juniors of v, increasing
    // return the people in calling order, starting with 1
}
```

Har line abhi nahi pata. Par ye pata hai ki `main` ko sirf `kids` banana aur result print karna hai.

### Input ke baare me sawaal

- Kya seniors ke numbers unke juniors se chhote hote hain? **Nahi.** Doosre sample me person 5 person 2 ka senior hai. Numbers bas naam hain.
- Kya kisi person ke koi juniors na hon aisa ho sakta hai? **Haan**, neeche ke zyadatar logon ke koi nahi.
- Kya kisi ke bahut juniors ho sakte hain? **Haan**, `n - 1` tak agar sab Anjali ke neeche hon.
- Tree kitna gehra ho sakta hai? **`n - 1` levels**, jab wo ek chain ho.

### Output ke baare me sawaal

- Ek line, `n` numbers? **Haan.**
- Kya ye hamesha 1 se shuru hota hai? **Haan.**
- Kya har person theek ek baar print hota hai? **Haan.** Har person ko theek ek call milti hai.

### Juniors badhte order me kaise milein?

Input har person `i` ka senior `p_i` deta hai, order `i = 2, 3, …, n` me. Agar hum unhe isi order me padhein aur `i` ko `kids[p_i]` me jodein, to har list ko uske juniors badhte numbers ke saath milte hain, to har list pehle se **sorted** hai. Sorting ki zaroorat nahi.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
5
1 2 3 4          ->  1 2 3 4 5
```

**Kyun ye example?** Ek chain. Har ek ka ek junior, to order bas chain ke neeche chalta hai. `n = 10^5` ke saath yahi shape hai jo `10^5` levels gehri hai.

```text
6
1 1 1 1 1        ->  1 2 3 4 5 6
```

**Kyun ye example?** Ek star. Anjali sabko khud call karti hai, badhte order me. Yahan stack ek saath bahut logon ko rakhta hai, sab ek hi person ke juniors.

```text
5
3 4 5 1          ->  1 5 4 3 2
```

**Kyun ye example?** Ye bhi chain hai, par numbers **ghatte** hain: 1 ka junior 5, 5 ka junior 4, aur aise hi. Ye saabit karta hai ki hume tree ke peeche chalna hai, numbers ke nahi.

Ek aur example, jahan ek junior ka number uske neeche ke logon se bada hai:

```text
7
7 7 7 7 7 1      ->  1 7 2 3 4 5 6
```

**Kyun ye example?** Anjali ka ek junior hai, person 7, aur baaki sab 7 ke neeche hain. Jo solution maanta hai ki "seniors ke numbers chhote hote hain" aur lists ko kisi chatur order me bharta hai, wo yahan toot jaata hai. Hamare solution ko fark nahi padta: jab 7 pop hoti hai, wo 6, 5, 4, 3, 2 push karti hai, aur phir 2 pehle nikalti hai.

Haath se chalane ke liye hum pehla sample lenge: isme do juniors wali ek person hai, aur ek junior jiske apne juniors hain.

Kuch observations:

- Niyam ko likhne ka natural tareeka **recursion** hai: `call(v)` `v` record karta hai, phir har junior `c` ke liye `call(c)` chalata hai. Yahi bilkul preorder hai.
- Jab `call(2)` chal raha hai, `call(1)` apne loop ke beech me **intezaar** kar raha hai, abhi 3 ko call karna baaki hai. Call stack yaad rakhta hai ki "kaun abhi call ka intezaar kar raha hai". Ye yaad LIFO hai: sabse baad me ruki call sabse pehle chalti hai.
- To hum call stack ko intezaar karte logon ke **apne stack** se badal sakte hain.

### Brute force

Recursion jaisa hai waisa likho:

```python
def call(v):
    order.append(v)
    for c in kids[v]:
        call(c)
```

Ye sahi hai aur `O(n)` hai. Samasya **gehrai** hai. `10^5` logon ki chain par `call(1)` `call(2)` ka intezaar karta hai, jo `call(3)` ka intezaar karta hai, aur aise hi: ek saath call stack par `10^5` frames.

- **Python** default me 1000 frames par ruk jaata hai. `sys.setrecursionlimit` se limit badhana hamare runner par madad karta hai, par har frame asli memory leta hai aur program doosre judges par phir bhi crash ho sakta hai.
- **C++** ko lagbhag 8 MB stack milta hai. Is function ka ek frame, `vector` par uske loop ke saath, kuch darjan bytes leta hai, to `10^5` frames kinare ke paas hain; thoda bada frame use paar kar deta hai, aur tab program segmentation fault se mar jaata hai.
- **Java** ko zyadatar judges par chhota stack milta hai, lagbhag `10^4` frames, aur wo `StackOverflowError` phenkta hai.

To recursion sahi **idea** hai par galat **jagah** par yaad rakhta hai. Hamara apna stack heap par rehta hai, jahan laakhon entries ki jagah hai.

### Optimal

Un logon ka stack rakho jinhe call milegi par abhi mili nahi.

1. Person 1 push karo.
2. Jab tak stack khaali nahi: `u` **pop** karo, `u` **record** karo (use abhi call mili), aur **uske juniors push** karo.
3. Juniors ko **ghatte** order me push karo, sabse bada pehle. Tab sabse chhota junior top par hai aur agla pop hota hai, jo theek wahi junior hai jise `u` pehle call karti hai.

```python
def call_order(n, kids):
    order = []
    st = [1]
    while st:
        u = st.pop()
        order.append(u)
        for c in reversed(kids[u]):
            st.append(c)
    return order
```

Ye pehle-gehrai wale niyam ko kyun maanta hai? Jab `u` pop hoti hai, uske juniors baaki sab intezaar karne walon ke **upar** push hote hain. To `u` ke neeche ka sab kuch us har cheez se pehle pop hota hai jo stack me `u` ke neeche thi. Yahi hai "is junior ki poori chain agle se pehle khatam karo".

Chalo pehla sample shuru se haath se chalate hain. `kids[1] = [2, 3]`, `kids[2] = [4, 5]`, `kids[3] = [6]`, baaki khaali. Stack neeche se upar banaya hai.

```text
step  pop   record     push (largest first)   stack after
0     -     -          1                      [1]
1     1     1          3, 2                   [3, 2]
2     2     1 2        5, 4                   [3, 5, 4]
3     4     1 2 4      -                      [3, 5]
4     5     1 2 4 5    -                      [3]
5     3     1 2 4 5 3  6                      [6]
6     6     ... 3 6    -                      []
```

Jawab `1 2 4 5 3 6` hai. Step 2 dekho: 3 step 1 me push hui thi, par 4 aur 5 uske upar push hote hain, to 3 tab tak intezaar karti hai jab tak 2 ke neeche ki poori chain khatam na ho.

Ab doosra sample, jahan numbers tree ke peeche nahi chalte. `kids[1] = [3, 5, 8]`, `kids[3] = [6]`, `kids[6] = [4, 7]`, `kids[5] = [2]`.

```text
pop 1   push 8, 5, 3     stack [8, 5, 3]
pop 3   push 6           stack [8, 5, 6]
pop 6   push 7, 4        stack [8, 5, 7, 4]
pop 4                    stack [8, 5, 7]
pop 7                    stack [8, 5]
pop 5   push 2           stack [8, 2]
pop 2                    stack [8]
pop 8                    stack []
```

Jawab `1 3 6 4 7 5 2 8` hai.

#### Recursion ka apna call stack, bana hua

Ye dekhne ke liye ki hamara stack recursion ki nakal karta hai, chalo pehle sample par recursive version ka call stack banate hain. Har line ek pal hai; frames neeche se upar likhe hain, aur har frame dikhata hai ki use abhi kin juniors ko call karna baaki hai.

```text
call(1) [2,3 left]                                         record 1
call(1) [3 left]  call(2) [4,5 left]                       record 2
call(1) [3 left]  call(2) [5 left]  call(4) [none]         record 4
call(1) [3 left]  call(2) [5 left]                         4 returns
call(1) [3 left]  call(2) []        call(5) [none]         record 5
call(1) [3 left]                                           2 and 5 return
call(1) []        call(3) [6 left]                         record 3
call(1) []        call(3) []        call(6) [none]         record 6
```

Ab har pal ki sirf "left" lists upar se neeche padho, aur tumhe bilkul hamara stack milta hai: 2 record karne ke baad intezaar karne wale log 4 aur 5 (frame 2 se) aur 3 (frame 1 se) hain, aur 4 pehle jaayegi. Us pal hamara stack `[3, 5, 4]` hai. Recursion wahi intezaar karne wale log rakhta hai, bas apne frames me bikhre hue. Hamara version log rakhta hai aur frames phenk deta hai, kyunki ek baar person record ho jaaye, uske frame ke paas juniors baantne ke alawa koi kaam nahi.

#### Har person theek ek baar pop kyun hoti hai

1 ke alawa har person ek baar push hoti hai, apne senior dwara, jab senior pop hoti hai. Person 1 shuru me ek baar push hoti hai. Push hui person theek ek baar pop hoti hai, kyunki loop stack khaali hone tak chalta hai. To har person theek ek baar record hoti hai, aur loop kul `n` pops aur `n` pushes karta hai.

#### Hamara stack kitna gehra jaata hai?

Chain par stack kabhi ek se zyada person nahi rakhta: ek pop, uska ek junior push. Star par wo ek saath `n - 1` log rakhta hai, sab Anjali ke juniors. Har case me size zyada se zyada `n` hai, to size `n` ka array kaafi hai. Recursion se milao, jahan **chain** khatarnak case thi. Hamare stack ko tree ki gehrai se fark nahi padta.

> **Note:** Ye recursion ko loop me badalne ka "aasaan case" hai: node ka kaam (use record karna) uske children par calls se **pehle** hota hai, aur unke baad kuch nahi hota. Tab frame ko ye yaad nahi rakhna padta ki kahan se dobara shuru kare, aur stack sirf log rakh sakta hai. Jab kaam children ke lautne ke **baad** hona ho (jaise unke totals jodna), to har frame ko ek "step" field bhi chahiye. Is chapter ki samasya `wing-dues-rollup` theek yahi karti hai.

### Galat mod jo dekhne layak hain

**Juniors ko badhte order me push karna.** `for c in kids[u]: push(c)` loop natural lagta hai. Par tab **sabse bada** junior top par aata hai aur pehle call hota hai. Pehle sample par jawab `1 3 6 2 5 4` ban jaata hai. **Seekh: stack order ulat deta hai. Badhte order me pop karna hai to ghatte order me push karo.**

**Queue use karna.** Queue **sabse purane** intezaar karne wale ko pop karti hai. Tab Anjali ke saare juniors unke kisi bhi junior se pehle call hote hain: order level dar level hai, pehle sample par `1 2 3 4 5 6`. Ye alag order hai, jise breadth-first kehte hain. **Seekh: "sabse nayi shuru hui chain pehle khatam karo" LIFO hai, jo stack hai. Queue FIFO hai.**

**Person ko push par record karna.** Tab push ke pal ko call ka pal maan liya jaata hai. Jab 1 pop hoti hai, 2 aur 3 dono ek saath record ho jaate hain, 2 ke kisi ko call karne se pehle. Output phir se `1 2 3 4 5 6` hai. **Seekh: is simulation me pop hi call hai. Push ka matlab bas "ise baad me call milegi".**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya `kids` lists **badhte** order me hain? Haan, kyunki hum unhe `i = 2, 3, …, n` se bharte hain.
- Kya hum juniors ko **sabse bade** se sabse chhote tak push karte hain? Haan.
- Kya hum person ko **pop** hone par record karte hain? Haan.
- Kya kahin bhi **recursion nahi** hai? Haan.
- Kya stack kaafi bada hai? Size `n` ka array, ya badhti list, hamesha kaafi hai.

C me juniors har person ki list ke bina rakhe jaate hain: ek counting pass dhoondhta hai ki har person ke kitne juniors hain, aur ek array `kid` sabko rakhta hai, jahan `start[v]` batata hai ki `v` ke juniors kahan se shuru hote hain. Ise `i = 2, 3, …, n` se bharne par har block sorted rehta hai. Java me stack index ke saath ek saadha `int` array hai, jo boxing se bachata hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam ye sochne me tha ki call stack asal me kya rakhta hai.

## Jaancho aur seekho

Chalo code ko pehle sample par dekhte hain: har pop ek call hai, aur har push ek junior hai jo apni baari ka intezaar karti hai.

[[visual:fest-call-dry-run]]

### Time complexity kya hai?

Har person ek baar push aur ek baar pop hoti hai, aur har junior list ek baar padhi jaati hai. Saari lists ki kul lambai `n - 1` hai. To Time complexity `O(n)` hai.

### Space complexity kya hai?

`kids` lists `n - 1` numbers rakhti hain, stack zyada se zyada `n`, aur jawab `n`. To `O(n)`.

### Dilchasp observations

- Recursive version aur stack version **same** order me **same** kaam karte hain. Sirf wo jagah badalti hai jahan intezaar karti calls rakhi jaati hain: call stack, ya heap par ek array.
- Recursion ka worst case (chain) hamare stack ka best case hai (size 1). Hamare stack ka worst case (star, size `n - 1`) recursion ke liye bematlab hai (gehrai 1).
- Stack kabhi ek hi person ko do baar nahi rakhta, kyunki har person ka sirf ek senior hai aur sirf wahi use push karti hai.
- Har person ke juniors output me block ki tarah aate hain: person ke theek baad uska poora subtree aata hai, phir uska agla sibling. To kisi bhi person ka subtree output me ek lagaatar hissa hai.

### Kisi bhi output par jaldi sanity check

Do seedhi baatein jawab ko nazar se jaanchne deti hain. Pehli, har person ka senior output me uske **pehle** aata hai, kyunki person tabhi push hoti hai jab uska senior pop ho. Doosri, ek person ke juniors me chhota number hamesha pehle aata hai. Agar tumhare output par koi bhi baat galat ho, to push ka order ya record ka pal galat hai.

### Aam galtiyan

- Juniors ko badhte order me push karna.
- Queue use karna.
- Push par record karna.
- `10^5` gehri chain par recursive function.
- Juniors ko seniors ke numbers se sort karna, ya `p_i < i` maan lena.

### Tests har galat idea ko kaise pakadte hain

- **Badhta push** do ya zyada juniors wali kisi bhi person par fail hota hai, jo pehle sample me hi hai.
- **Queue** aur **push par record** dono tab fail hote hain jab kisi junior ke apne juniors hon aur ek sibling abhi intezaar me ho; pehle sample me ye bhi hai, aur `caterpillar` tests me ye ek lambi chain ke saath-saath hai.
- **Recursion** `10^5` logon ke `chain` tests se jaancha jaata hai; ye hamare runner par kuch languages me pass ho sakta hai par doosri jagah surakshit nahi, aur statement explicit stack maangta hai.

### Hamare tests kaunse edge cases jaanchte hain

Do log, number order me chain, ulte number order me chain, star, poora binary tree, Anjali ka ek junior jiske neeche baaki sab, `10^5` ki chain, `10^5` ka star, broom (lambi chain jo star par khatam hoti hai), aur bade random trees.

### Interview follow-ups

- "Har person ke number ke saath uski **gehrai** print karo." Pairs `(person, depth)` push karo; junior ko `depth + 1` milta hai.
- "Wo order print karo jisme log **khatam** karte hain (jab unke saare juniors ho jaayein)." Ye postorder hai. Frames `(person, step)` push karo, ya person ko uske juniors se pehle ek baar aur push karo aur use doosri baar pop hone par record karo.
- "`kids` lists rakhe bina karo." Aasaani se nahi: kisi person ke juniors dhoondhne ke liye saare `n` seniors scan karne padenge, jo ise `O(n^2)` bana deta hai. Lists ek baar banana sahi saudaa hai.
- "Juniors ko ab **ghatte** order me call karna hai." Unhe badhte order me push karo. Niyam hamesha wahi hai: jis order me pop chahiye uska ulta push karo.
- "Gehrai `d` par calls rok do." Har person ke saath gehrai rakho aur gehrai `d` wali person ke juniors push mat karo. Stack version ise aasaan banata hai, kyunki saari state saamne dikhti hai.

**Reflection: recursion aur stack ek hi machine hain. Call stack rakhta hai "kaun aage chalne ka intezaar kar raha hai"; hamara stack rakhta hai "kaun call ka intezaar kar raha hai". Us yaad ko chhote call stack se heap ke bade array me le jaana hi poori trick hai, aur isme bas itna dhyan chahiye ki ulte order me push karo taaki stack logon ko sahi order me lautaye.**
