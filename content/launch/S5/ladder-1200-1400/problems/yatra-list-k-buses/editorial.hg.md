## Samasya

**`n` slips ki chain ko `k` lagaataar hisson me kaato jinke size me zyada se zyada 1 ka fark ho, bade hisse pehle, aur har hissa print karo (khaali hissa `0` print karta hai). Ise `splitIntoBuses(head, k)` ke roop me likho.**

```text
Input                 Output
7 3                   3 14 3 9
14 3 9 21 5 8 30      2 21 5
                      2 8 30
```

`7 = 3 · 2 + 1`: har bus ko 2 yatri milte hain, aur bacha hua ek bus 1 me jaata hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan sabse kaam ka sawaal hai "agar buses yatriyon se zyada hon to?". Iska jawab (khaali hisse, phir bhi print) loop aur output dono badalta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Input ek **linked list** (slips ki chain) aur ek number `k` hai.
- Hisse **lagaataar** hain: hum sirf links kaatte hain, kram kabhi nahi badalte.
- Sizes me **zyada se zyada 1** ka fark hai.
- **Pehli** buses extra yatri leti hain.
- Hamesha theek **`k` lines** hoti hain, khaali buses ke liye bhi.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<Node*> splitIntoBuses(Node* head, int k) {
    // returns k heads; parts[b] is the first slip of bus b + 1,
    // or nullptr when that bus is empty
}
```

Steps abhi nahi pata. Par ye pata hai ki output usi chain me `k` pointers hain, aur chain aise kaatni hai ki har hissa ek `null` link par khatam ho.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.**
- Kya `k` 1 ho sakta hai? **Haan**: poori chain ek bus me, koi cut nahi.
- Kya `k`, `n` se bada ho sakta hai? **Haan.** Tab kuch buses khaali hain.
- Kya tokens dohra sakte hain? **Haan.** Hum tokens kabhi milate nahi, to fark nahi padta.
- Kya shuru karne se pehle `n` pata hai? **Nahi.** Haath me sirf head hai. Lambai jaanne ke liye chain par chalna padega.
- Kya tokens bade ho sakte hain? **`10^6` tak**, aur hum unhe bas output me copy karte hain, to har jagah `int` kaafi hai. Sizes aur ginti zyada se zyada 50000 hain.

### Output ke baare me sawaal

- Kitni lines? **Theek `k`.**
- Khaali bus kya hai? Line **`0`**.
- Kya bus ke andar yatriyon ka kram chain wala hai? **Haan.**

> **Note:** Do sharten sizes ko poori tarah tay kar deti hain. "Zyada se zyada 1 ka fark" matlab har size kisi `q` ke liye `q` ya `q + 1` hai. "Bade pehle" matlab `q + 1` wale sizes pehle aate hain. Dono ko poora karne ka sirf ek tareeka hai. To samasya ka theek ek sahi jawab hai, aur kaam use dhoondhna hai, chunna nahi.

Sirf ek tareeka kyun? Maan lo saare sizes `q` ya `q + 1` hain, aur unme se `m` sizes `q + 1` hain. Tab total `k · q + m = n` hai, `0 ≤ m ≤ k` ke saath. Agar `m < k`, to isse `q = n / k` aur `m = n % k` nikalna padta hai. (Agar `m = k`, to har size `q + 1` hai, jo wahi hai jaise saare sizes `q' = q + 1` hon aur `m = 0`.) To sizes ka multiset tay hai, aur "bade pehle" unka kram tay karta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
n = 6, k = 3   ->  sizes 2 2 2
```

**Kyun ye example?** Ye barabar bat jaata hai. Koi extra yatri nahi, aur har bus same hai.

```text
n = 10, k = 4  ->  sizes 3 3 2 2
```

**Kyun ye example?** `10 = 4 · 2 + 2`. Do yatri bachte hain, aur wo bus 1 aur 2 me jaate hain. Ek lubhaane wala shortcut yahan `3 3 3 1` deta hai, jo "zyada se zyada 1" wala niyam todta hai.

```text
n = 3, k = 5   ->  sizes 1 1 1 0 0
```

**Kyun ye example?** Yatriyon se zyada buses. Quotient 0 hai aur remainder 3: pehli teen buses ko ek-ek milta hai, aakhri do khaali hain.

Haath se chalane ke liye hum pehla sample (`n = 7`, `k = 3`) lenge: isme remainder hai, to ek bus baaki se badi hai.

Kuch observations:

- Sizes sirf `n` aur `k` par nirbhar hain, tokens par nahi. `n = k · q + r` likho jahan `0 ≤ r < k`. Integer arithmetic me ye `q = n / k` aur `r = n % k` hai.
- `r` buses ko `q + 1` aur `k - r` buses ko `q` milta hai. Jaancho: `r(q + 1) + (k - r)q = kq + r = n`. Har yatri ko seat mili.
- "Bade pehle" matlab buses `0, 1, ..., r - 1` (0 se ginkar) ko `q + 1` milta hai. To bus `b` ko `q + (1 if b < r else 0)` milta hai.
- `size` slips ke baad chain kaatne ke liye hum hisse ki **aakhri slip** par khade hote hain, jo hisse ke head se `size - 1` steps aage hai, uska `next` save karte hain, aur uska `next` `null` kar dete hain.

### Kaunsa tool aur kyun

Statement kehta hai "chain", "head", "agli slip tak pin": ye ek **linked list** hai, aur kaam hai "links badlo, values nahi". Clue map ke hisaab se tools hain pointer ke saath ek walk aur **kaatne se pehle `next` save karne** ki aadat. Koi stack, heap ya recursion nahi chahiye. Doosra idea seedha arithmetic hai: remainder ke saath division sizes deta hai. Bahut se CF-800 problems ki tarah, ye ek data-structure step ko ek chhote maths step se milata hai, aur har step ka apna jaal hai.

Contest me topic chhupa hota hai, aur jo learner "buses" dekhta hai wo queues ya greedy seating sochne lag sakta hai. Tool tay karne wale shabd "chain", "head" aur "cut" hain: data pehle se linked hai, aur koi line me intezaar nahi kar raha. Jab input ek list ho jis par sirf aage chal sakte ho, pehle poochho ki pehle badlav se pehle kya jaanna zaroori hai (yahan, lambai), aur use ek alag walk se nikaalo.

### Brute force

Sabse aasan idea: pehle chain ko array me copy karo, phir slice karo.

```python
a = tokens as a list
pos = 0
for b in range(k):
    size = n // k + (1 if b < n % k else 0)
    print(size, a[pos:pos + size])
    pos += size
```

Ye sahi aur tez hai, aur hum ise asli hal jaanchne ke liye `brute.py` ke roop me rakhte hain. Par ye statement ka sawaal hal nahi karta: nateeja kati hui chain ke `k` heads nahi hai, aur isko saare data ki doosri copy chahiye. Interview me "array me copy karo" aksar wahi cheez hai jo interviewer sabse pehle mana karta hai.

Brute force checker ke roop me phir bhi kaam ka hai. Random chhote inputs par (jaise `n` 11 tak aur `k` 7 tak, aur `k > n` wale cases), dono programs chalao aur outputs milao. Slicing wala code itna seedha hai ki usme galti mushkil hai, to koi bhi fark pointer wale code ki taraf ishaara karta hai.

### Optimal

Chain par do passes, dono seedhe:

1. **Gino.** Head se ant tak chalo aur `n` gino.
2. **Kaato.** Har bus `b` ke liye: `size` nikaalo. Agar `size == 0`, head `null` hai. Warna head `cur` hai; `size - 1` steps chalo; `nxt = cur.next` save karo; `cur.next = null` se kaato; `cur = nxt` se aage badho.

```python
base, extra = n // k, n % k
cur = head
for b in range(k):
    size = base + (1 if b < extra else 0)
    if size == 0:
        parts.append(None)
        continue
    parts.append(cur)
    for step in range(size - 1):
        cur = cur.next
    nxt = cur.next
    cur.next = None
    cur = nxt
```

Chalo ise pehle sample `14 3 9 21 5 8 30` par `k = 3` ke saath haath se chalate hain. Yahan `base = 2`, `extra = 1`.

```text
b = 0: size = 2 + 1 = 3. head = 14.
       walk 2 steps: 14 -> 3 -> 9. cur = 9.
       nxt = 21. cut 9 -> null. cur = 21.
       bus 1: 14 3 9
b = 1: size = 2. head = 21.
       walk 1 step: 21 -> 5. cur = 5.
       nxt = 8. cut 5 -> null. cur = 8.
       bus 2: 21 5
b = 2: size = 2. head = 8.
       walk 1 step: 8 -> 30. cur = 30.
       nxt = null. cut 30 -> null (it was already null). cur = null.
       bus 3: 8 30
```

Ye expected output se milta hai. Aakhri bus dekho: uski aakhri slip ka link pehle se `null` tha, aur use phir se "kaatne" se koi nuksaan nahi.

Ab doosra sample, `40 41 42` aur `k = 5`: `base = 0`, `extra = 3`.

```text
b = 0: size 1. head 40. walk 0 steps. nxt = 41. cut. cur = 41.
b = 1: size 1. head 41. walk 0 steps. nxt = 42. cut. cur = 42.
b = 2: size 1. head 42. walk 0 steps. nxt = null. cut. cur = null.
b = 3: size 0. head null.
b = 4: size 0. head null.
```

Paanch lines: `1 40`, `1 41`, `1 42`, `0`, `0`.

Ek aur, jaal wala case `n = 10`, `k = 4`, slips `1` se `10`: `base = 2`, `extra = 2`.

```text
b = 0: size 3. head 1. walk to 3. cut after 3.   bus 1: 1 2 3
b = 1: size 3. head 4. walk to 6. cut after 6.   bus 2: 4 5 6
b = 2: size 2. head 7. walk to 8. cut after 8.   bus 3: 7 8
b = 3: size 2. head 9. walk to 10. cut after 10. bus 4: 9 10
```

Yahan chain pehle aur baad me, slips aur pins ki tarah bani hai:

```text
before: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10 -> null
after:  1 -> 2 -> 3 -> null
        4 -> 5 -> 6 -> null
        7 -> 8 -> null
        9 -> 10 -> null
```

Sirf teen links badle (3, 6 aur 8 ke baad). 10 ke baad wala link pehle se `null` tha. Memory me koi slip nahi hili; sirf pins badle.

> **Note:** Line `nxt = cur.next` ko `cur.next = None` se **pehle** aana chahiye. Agar pehle kaatoge, to aage badhte waqt `cur.next` pehle hi `null` hoga, aur chain ka baaki hissa kho jaayega. Ye is stage ki galti number 6 hai: "list ka baaki hissa kho dena".

Ek galat mod jo dekhne layak hai: "har bus `ceil(n / k)` yatri le jab tak chain khatam na ho". Sunne me theek lagta hai, par pehla sample try karo: `ceil(7 / 3) = 3`, to bus 1 aur 2 me se har ek 3 leti hai, aur bus 3 ko sirf bachi hui 1 slip milti hai. Sizes `3 3 1` me 2 ka fark hai. `n = 10`, `k = 4` ke liye ye `3 3 3 1` deta hai. Pehli buses bhari, aakhri lagbhag khaali, aur do sizes me 2 ka fark. **Seekh: "jitna ho sake barabar" remainder ki baat hai, upar round karne ki nahi. `q` aur `r` nikaalo, phir `r` extra seats ek-ek karke baanto.**

Doosra galat mod: extra yatri **aakhri** buses ko do, kyunki "pehli buses pehle nikalti hain aur halki honi chahiye". Sizes set ke roop me sahi hain (pehle sample ke liye `2 2 3`), par kram galat hai. **Seekh: padho ki kaunse sire ko bade hisse milte hain; statement ise tay karta hai.**

Teesra galat mod: "jab chain khatam ho, ruk jao". `n = 3` aur `k = 5` ke saath ye sirf teen lines print karta hai. Statement ne `k` lines maangi thi. **Seekh: loop buses par chalta hai, yatriyon par nahi; khaali bus bhi bus hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `n` kisi bhi cut se pehle ek walk se gina gaya? Haan.
- Kya `b < n % k` ke liye `size` = `n / k + 1`, warna `n / k`? Haan.
- Kya cut se **pehle** `next` save hua? Haan.
- Kya size-0 wali bus `cur` ko chhue bina `null` head deti hai? Haan; tab `cur` pehle se `null` hai, kyunki extra khatam ho chuke aur `base` 0 hai.
- Kya hum theek `k` lines print karte hain? Haan, har hisse ke liye ek, khaali ke liye `0`.

[[code-tabs]]

C++ aur C me nodes ek array (`pool`) me rakhe gaye hain aur pointers se jude hain, to list banane me ek hi allocation lagta hai. Java aur JavaScript har slip ke liye ek object banate hain, jo 50000 slips ke liye theek hai.

Languages ke kuch notes:

- **Python:** `None` khaali head hai. Loop `for step in range(size - 1)` `size == 1` par 0 baar chalta hai, jo bilkul sahi hai: head hi aakhri slip hai.
- **C++:** function `vector<Node*>` lautata hai; khaali bus `nullptr` hai. Jab `cur` `nullptr` ho to `cur->next` mat bulao. Hamare loop me ye sirf size-0 bus ke liye ho sakta hai, aur wo walk chhod deti hain.
- **Java:** `new Node[k]` pehle se `null` se bhara hai, to khaali buses ke liye kuch nahi karna. Saaf dikhne ke liye hum phir bhi set karte hain.
- **C:** caller `k` size ka array `parts` deta hai; function use bharta hai. Nodes ke liye ek `malloc`, heads ke liye ek.
- **JavaScript:** nodes saade objects `{ val, next }` hain; `null` khaali link hai.

Print karna har hisse ko uske head se `null` tak chalta hai. Kyunki humne har hissa kaata, wo walk khud sahi jagah ruk jaati hai. Agar koi cut chhoot jaata, to pehli bus chain ka poora baaki hissa print karti, jo is bug ko pakadne ka jaldi tareeka hai.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: pointer har bus ke andar chalta hai, aur har bus ke aakhri yatri ke baad ka link kaata jaata hai.

[[visual:yatra-buses-dry-run]]

### Time complexity kya hai?

Ginti `n` slips par chalti hai. Kaatna kul milakar har slip par ek baar aur chalta hai (hisse overlap nahi karte), aur buses wala loop `k` baar chalta hai. To Time complexity `O(n + k)` hai. Print karna har hisse par ek baar aur chalta hai, phir bhi `O(n + k)`.

### Space complexity kya hai?

`k` heads ko `O(k)` chahiye. Chain khud dobara use hoti hai: hum zyada se zyada `k` links badalte hain, koi slip copy nahi hoti.

### Dilchasp observations

- Sizes pehle cut se pehle tay ho jaate hain. "Kitna bada" ko "kahan kaatna" se alag rakhne se pointer wala code chhota rehta hai.
- Jab `k > n`, to `base = 0` aur `extra = n`: jis bus ko yatri milta hai use theek ek milta hai. Formula ko koi alag case nahi chahiye.
- Jab `k = 1`, to `size = n`, hum aakhri slip tak chalte hain aur ek link "kaatte" hain jo pehle se `null` hai. Phir se koi alag case nahi.
- Print hui line ginti `c` se shuru hoti hai. Isse khaali buses dikhti hain (`0`), khaali line ki jagah, jo output padhte waqt ya judge ke spaces trim karne par aasani se chhoot jaati.
- Hum zyada se zyada `k - 1` asli cuts karte hain (aur ant me ek bekaar wala). Kaam lagbhag poora chalna hai, aur chalna zaroori hai: slip 25000 ke baad ki seema dhoondhne ke liye kisi ko 25000 slips paar karni padengi, kyunki linked list me index nahi hota.
- Bus ke andar walk `size - 1` steps ki hai, `size` ki nahi: hume hisse ki aakhri slip **par** khada hona hai, taaki uska link kaat sakein. Ek step aage (agle hisse ke head par) khade hona der hai, kyunki singly linked list peeche nahi ja sakti.

### Aam galtiyan

- Har bus ke liye `ceil(n / k)`: sizes me 1 se zyada fark ho sakta hai.
- Extra shuru ki jagah ant me.
- Khaali buses chhod dena: `k` se kam lines.
- `next` save karne se pehle kaatna: chain ka baaki hissa kho jaata hai.
- `size - 1` ki jagah `size` steps chalna: cut ek slip der se lagta hai.

### Ek jaldi stress test

Sabse sasta check ek loop hai: 1 se 12 tak har `n` aur 1 se 15 tak har `k` ke liye list `1 .. n` banao, use kaato, aur teen baatein jaancho. Lines `k` hain. Sizes ka jod `n` hai aur unme zyada se zyada 1 ka fark hai, ek bus se agli tak kabhi badhte nahi. Hisson ko ek ke baad ek padhne par wapas `1 .. n` milta hai. Ye teen baatein theek statement hain, to jo program saare 180 cases paas kare wo bahut sambhav sahi hai.

### Hamare tests ke edge cases

`n = 1` ke saath `k = 1` aur `k = 3`, `k = n`, `k = n - 1` (sirf bus 1 me do), `k` `n` se bahut upar (bahut si `0` lines), `n` jo `k` se bat jaaye, `10` me `4` (`ceil` wala jaal), aur `n = 50000` ke saath `k = 1` aur `k = 50000`.

### Interview ke follow-up sawaal

- "Ek pass me karo, pehle gine bina." `n` ke bina sizes nahi pata chal sakte; par agar list apni lambai rakhti hai (bahut si list classes rakhti hain), to ginti wala pass muft hai.
- "Hisse nayi lists ke roop me lautao aur asli chain poori chhodo." Tab chalte waqt nodes copy karo; space `O(n)` ho jaata hai.
- "Chain circular hai (aakhri slip pehli ki taraf point karti hai)." Head par wapas aane tak chal kar gino, phir pehle use seedhi chain me kaato.
- "Zyada se zyada `m` size ke hisse, jitne kam ho sakein, sizes jitne barabar ho sakein." Pehle `k = ceil(n / m)`, phir yahi samasya.
- "`k` hisson ko wapas ek chain me jodo." Ek `tail` pointer rakho; har non-empty hisse ke liye `tail.next` ko uske head se jodo aur `tail` ko hisse ki aakhri slip par le jao. Phir se linear time.
- "Yatri ek-ek karke aate hain aur `n` pehle se nahi pata, par `k` tay hai." Tab ant tak sizes nahi pata; pehle sab ikattha karo, ya har hisse ki seema par ek pointer rakho aur list badhne par seemayein khiskao.

**Seekh: linked-list ki samasya aksar do chhoti samasyayein jodi hui hoti hai, yahan "har hisse me kitne" (arithmetic) aur "kahan kaatna" (pointers). Pehli ko kaagaz par hal karo, phir doosri ek chhoti, surakshit walk ban jaati hai: `next` save karo, kaato, aage badho.**
