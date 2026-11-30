## Samasya

**`n` darzi pays `a[1..n]` se shuru karte hain. `q` rounds me se har ek darzi `l` se `r` tak ki pay me `x` rupaye jodta hai (negative bhi ho sakta hai). Sabse zyada final pay aur us pay wala sabse chhota darzi number print karo.**

```
Input:
5 3
300 200 500 400 100
1 3 150
2 5 -50
4 5 200

Output:
600 3
```

Final pays hain `300 + 150 = 450`, `200 + 150 - 50 = 300`, `500 + 150 - 50 = 600`, `400 - 50 + 200 = 550` aur `100 - 50 + 200 = 250`. Sabse zyada 600 hai, aur wo darzi 3 ki hai.

## Samasya samjho

Turant code par mat koodo. Pehle task ko uske hisson me todte hain.

Yahan 2 kaam hain, ek ke baad ek:

1. **`q` range updates lagao** ek aise array par jo 0 se shuru nahi hota: wo pays `a[1..n]` se shuru hota hai.
2. **Maximum dhoondho** final array ka, tie par **sabse chhote index** ke saath.

Pehla kaam wahi hai jiske baare me ye chapter hai. Ek round darziyon ke poore block ko chhoota hai, aur hume sirf final pays chahiye, saare rounds ke baad. To saare updates pehle aate hain aur saara padhna baad me. Yahi wo kram hai jahan **difference array** chamakta hai.

Doosra kaam aasan lagta hai, par usme 3 jaal chhupe hain, aur har ek asli galat jawab hai.

Wo details jo output tay karti hain:

- **Final pay `a[i]` plus darzi `i` ke saare raises hai.** Shuruaati pay ginti me aati hai. Chhoti pay par bada raise bhi haar sakta hai.
- **`x` negative ho sakta hai.** To final pay shuruaati pay se kam ho sakti hai, aur 0 se neeche bhi ja sakti hai.
- **Tie sabse chhote darzi number ko jaata hai.** Agar darzi 2 aur 4 dono top par khatam hon, to hum 2 print karte hain.
- **Hum 2 numbers print karte hain:** pay, phir darzi number, jo 1-based hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read a -> for every round: note "x more for tailors l..r" -> work out every final pay -> keep the highest (smallest number on ties) -> print pay and number
```

> **Note:** Jab problem "kuch updates karo, phir best dhoondho" ho, to dono hisse alag-alag hal karo aur har ek ko akele test karo. Yahan zyaadatar galat jawab doosre hisse se aate hain, "aasan" maximum se, range updates se nahi.

### Input ke baare me sawaal

- Kitne darzi? **1 se 10^5 tak.**
- Kitne rounds? **1 se 10^5 tak.**
- Shuruaati pay kitni badi? **1 se 10^9 tak.** Hamesha positive.
- Badlaav kitna bada? **-10^9 se 10^9 tak.** Negative, zero aur positive sab allowed hain.
- Kya round 1 darzi ko dhak sakta hai? **Haan,** jab `l = r`. Wo sabko bhi dhak sakta hai, `l = 1, r = n`.

### Output ke baare me sawaal

- Final pay kitni badi ho sakti hai? **Lagbhag `10^9 + 10^5 · 10^9 ≈ 10^14`,** agar har round same darzi ko 10^9 de. Aur cuts ke saath lagbhag `-10^14` tak neeche. Iske liye **64-bit type** chahiye: C++ me `long long`, Java me `long`. 10^9 plus 10^9 ke 2 raises bhi `3 · 10^9` hai, jo `int` (lagbhag `2.1 · 10^9`) se zyada hai.
- Kya jawab negative ho sakta hai? **Haan,** jab cuts sabko 0 se neeche dhakel dein.
- Kya kai output sahi ho sakte hain? **Nahi.** Tie ka niyam darzi chunta hai.

Chhote sawaal, par har ek code badalta hai: 64-bit type, best ki shuruaati value, `a[i]` jodna, aur comparison operator.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** pays `300 200 500 400 100`, rounds `(1, 3, 150)`, `(2, 5, -50)`, `(4, 5, 200)` → `600 3`.

**Kyun ye example?** Isme ek raise, ek cut, aur 2 overlap karte rounds hain. Sabse acchi baat, sabse bade total raise wale darzi (darzi 4 aur 5, har ek +150) jeetne wale **nahi** hain. Jo hal shuruaati pay bhool jaata hai wo yahan fail hota hai.

**Example 2:** pays `10 20 10 20`, rounds `(1, 1, 10)`, `(3, 4, -5)` → `20 1`.

**Kyun ye example?** Darzi 1 aur 2 same pay, 20, par khatam hote hain. Jawab darzi 1 hona chahiye, chhota number. Jo hal best ko `>=` par badalta hai wo `20 2` print karta hai.

**Example 3:** pays `5 3 4`, rounds `(1, 3, -10)`, `(2, 2, -1)` → `-5 1`.

**Kyun ye example?** Har final pay negative hai: `-5, -8, -6`. Jo hal apna best 0 se shuru karta hai use 0 se upar koi pay nahi milti, aur wo `0 0` print karta hai, aisi pay jo kisi darzi ki nahi.

Chalo Example 1 par darzi 1 se shuru karke rounds haath se lagaate hain:

- Shuru: `300 200 500 400 100`.
- Round `(1, 3, 150)`: darzi 1, 2, 3 ko 150 → `450 350 650 400 100`.
- Round `(2, 5, -50)`: darzi 2 se 5 ke 50 kate → `450 300 600 350 50`.
- Round `(4, 5, 200)`: darzi 4 aur 5 ko 200 → `450 300 600 550 250`.

Phir darzi 1 se scan karo: 450 ab tak ka best; 300 zyada nahi; 600 zyada hai, to darzi 3; 550 aur 250 zyada nahi. Hum `600 3` print karte hain. Yahi shabdon me brute force hai.

Observations:

- **Ek round pays ko sirf 2 kinaaron par badalta hai.** Darzi se darzi chalte hue, total raise darzi `l` par `x` badhta hai aur darzi `r + 1` par `x` waapas ghatata hai.
- **Raises aur shuruaati pays ek doosre se alag hain.** Pehle har darzi ka total raise nikaal sakte hain, aur aakhir me `a[i]` jod sakte hain.
- **Har final pay hume ek baar chahiye,** to saare rounds ke baad darziyon par 1 pass theek hai.
- **Maximum ek asli pay se shuru hona chahiye,** ya kisi aisi value se jo har mumkin pay se neeche ho. 0 dono me se kuch nahi, kyunki pays negative ho sakti hain.

### Brute force

Seedha tareeka har round ko darzi-darzi lagaata hai.

```
pay = a
for each round (l, r, x):
    for i = l to r:
        pay[i] = pay[i] + x
best = pay[1], who = 1
for i = 2 to n:
    if pay[i] > best: best = pay[i], who = i
print best, who
```

Ye saaf taur par sahi hai. Andar ka loop `r - l + 1` jod leta hai, `n` tak. `q` rounds ke saath ye `n · q` tak hai, aur limits par `10^5 · 10^5 = 10^10` jod. C++ lagbhag `10^9` simple steps per second karta hai, to ye karib 10 second hai, 1 second ki limit ke muqaable. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Aakhri scan slow hissa nahi hai; wo `n` ka 1 pass hai. Saara kharcha range updates me hai. To ilaaj hai har update ko O(1) banana, aur scan ko waise hi rakhna.

### Optimal

Chalo kinaaron wala observation use karte hain. `n + 2` zeros ka ek difference array `d` rakho. Round `(l, r, x)` ke liye:

```
d[l]     += x     // from tailor l on, the raise is x higher
d[r + 1] -= x     // from tailor r + 1 on, it is x lower again
```

Phir darzi `i` ka total raise running total `run = d[1] + d[2] + ... + d[i]` hai, aur final pay hai:

```
pay(i) = a[i] + run
```

Running total raise kyun deta hai? Round ka `+x` darzi `l` par running total me aata hai aur rehta hai. Uska `-x` darzi `r + 1` par aata hai aur use kaat deta hai. To round darzi `l..r` me `x` jodta hai aur baaki kahin kuch nahi. Har round apne aap aise hi kaam karta hai, aur unke asar jud jaate hain.

Shuruaati pays laane ka ek doosra, utna hi accha tareeka hai: **unhe bhi `d` me daal do**. Rounds se pehle `d[i] = a[i] - a[i - 1]` set karo (`a[0] = 0` ke saath). Phir `d` ka running total seedha `a[i]` plus raises hai. Dono tareeke same numbers dete hain. Hum `a[i] + run` rakhte hain kyunki isme galti karna mushkil hai: shuruaati pays round updates ke saath kabhi nahi milti.

`d[r]` nahi, `d[r + 1]` kyun? Kyunki darzi `r` abhi round ke andar hai. Uske bahar pehla darzi `r + 1` hai. Aur `n + 2` boxes kyun? `r = n` wala round `d[n + 1]` likhta hai, to boxes `d[0]` se `d[n + 1]` tak maujood hone chahiye.

Ab maximum. Hum `i` ko 1 se `n` tak chalaate hain, aur `best` aur `who` rakhte hain. Unhe sirf tab badalte hain jab `pay(i) > best`, strictly. Aise, jab koi baad wala darzi best ke sirf **barabar** ho, to pehla wala rehta hai, jo sabse chhota number hai. Aur `best` har mumkin pay se neeche shuru hota hai: C++ me `LLONG_MIN`, Java me `Long.MIN_VALUE`, Python me `None`. Phir darzi 1 use hamesha badal deta hai, aur wahan se `best` ek asli pay hai.

Chalo Example 1 chalaate hain. `n = 5`, to `d[0..6]`.

- Round `(1, 3, 150)`: `d[1] += 150`, `d[4] -= 150`. `d = 0 150 0 0 -150 0 0`.
- Round `(2, 5, -50)`: `d[2] += -50`, `d[6] -= -50`. `d = 0 150 -50 0 -150 0 50`.
- Round `(4, 5, 200)`: `d[4] += 200`, `d[6] -= 200`. `d = 0 150 -50 0 50 0 -150`.

Doosra round dekho: `x = -50`, to `d[6] -= -50` 50 **jodta** hai. Formula ko `x` ke sign se fark nahi padta; cuts ke liye koi special case nahi.

Ab pass:

- Darzi 1: `run = 150`, pay `300 + 150 = 450`. Shuruaat se zyada, to `best = 450`, `who = 1`.
- Darzi 2: `run = 150 - 50 = 100`, pay `200 + 100 = 300`. Zyada nahi.
- Darzi 3: `run = 100 + 0 = 100`, pay `500 + 100 = 600`. Zyada, to `best = 600`, `who = 3`.
- Darzi 4: `run = 100 + 50 = 150`, pay `400 + 150 = 550`. Zyada nahi.
- Darzi 5: `run = 150 + 0 = 150`, pay `100 + 150 = 250`. Zyada nahi.

Hum `600 3` print karte hain, wahi jo haath se aaya. Raises `150 100 100 150 150` the, aur sabse bada raise darzi 1, 4 aur 5 ko mila, par unme se koi nahi jeeta.

**Ye sahi kyun hai?** Har darzi `i` ke liye, `i` kadmon ke baad `run` hai `d[1] + ... + d[i]`, jo theek un rounds ke `x` ka jod hai jinke liye `l ≤ i ≤ r` (jis round ka `r < i` hai usne apna `x` joda bhi aur hataaya bhi). To `a[i] + run` asli final pay hai. Scan har final pay ek baar, darzi number ke kram me, dekhta hai aur sirf strictly zyada pay par badalta hai, to wo sabse zyada pay aur uske pehle darzi par khatam hota hai.

Ab lalchaane wale galat raaste.

Pehla hai `a[i]` bhoolna. Difference array banane ke baad `run` dekhkar sabse bada chun lena natural hai. Example 1 par ye darzi 1 ko 150 ke saath chunta hai. **Lekin ye galat jawab hai!** Sawaal final pay ka hai, aur darzi 1 450 par khatam hota hai jabki darzi 3 600 par. Seekh: difference array **badlaav** deta hai; final values shuruaati values plus badlaav hain.

Doosra hai `int`. 10^9 tak ki pays aur 10^9 tak ke badlaav `int` me aate lagte hain, aur akele-akele aate bhi hain. Par 10^9 ki pay par 10^9 ke 2 raises `3 · 10^9` hai. Java me `int` chupchaap ghoom jaata hai: `3 · 10^9` ban jaata hai `-1294967296`, aur jo darzi sach me sabse zyada kamaata hai wo sabse gareeb dikhta hai. C++ me signed overflow undefined behaviour hai, jo aur bura hai. Seekh: result ka size **jod** ka size hai, ek input ka nahi.

Teesra hai comparison me `>=`. Ye sabse zyada pay to wahi dhoondhta hai, par Example 2 par `who` ko darzi 1 se darzi 2 par le jaata hai jab darzi 2 sirf 20 ke barabar hai. Statement sabse chhota number maangta hai. Jab problem me tie ka niyam ho, to operator jawab ka hissa hai.

Chautha hai `best = 0`. Example 1 par ye kuch nahi badalta. Example 3 par koi pay 0 tak nahi pahunchti, to use kabhi kuch nahi badalta, aur program `0 0` print karta hai. Maximum ki shuruaat ek asli value ya har mumkin value se neeche honi chahiye.

**C++: difference array, phir shuruaati pays ke saath 1 pass.**

```cpp
vector<long long> d(n + 2, 0);
for (int j = 0; j < q; j++) {
    int l, r;
    long long x;
    cin >> l >> r >> x;
    d[l] += x;
    d[r + 1] -= x;
}
long long best = LLONG_MIN, run = 0;
int who = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    long long pay = a[i] + run;
    if (pay > best) { best = pay; who = i; }
}
cout << best << " " << who << "\n";
```

`a` bhi `vector<long long>` hai, to `a[i] + run` ek 64-bit jod hai.

**Java: wahi `long` ke saath.**

```java
long[] d = new long[n + 2];
for (int j = 0; j < q; j++) {
    int l = in.nextInt(), r = in.nextInt();
    long x = in.nextLong();
    d[l] += x;
    d[r + 1] -= x;
}
long best = Long.MIN_VALUE, run = 0;
int who = 0;
for (int i = 1; i <= n; i++) {
    run += d[i];
    long pay = a[i] + run;
    if (pay > best) { best = pay; who = i; }
}
System.out.println(best + " " + who);
```

Java me `a` ek `long[]` hai jo `in.nextLong()` se padha gaya. Agar `a` `int[]` hota, to bhi `a[i] + run` `long` me hota, kyunki `run` `long` hai; par `d` aur `run` ka `long` hona pakka zaroori hai.

## Code likho

Agar walk-through saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya `d` me `n + 2` boxes hain, aur minus `d[r + 1]` par hai?
- Kya `d`, `run`, `a` aur pay sab 64-bit hain?
- Kya final pay `a[i] + run` hai, shuruaati pay shaamil?
- Kya `best` har mumkin pay se neeche shuru hota hai, 0 par nahi?
- Kya comparison `>` hai, taaki tie par sabse chhota darzi number rahe?
- Kya print hone wala darzi number 1-based hai?

[[code-tabs]]

Saare 5 programs pays padhte hain, har round par 2 writes karte hain, phir 1 pass karte hain jo running total ko har shuruaati pay me jodta hai aur sabse zyada rakhta hai. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers 2^53, lagbhag 9 · 10^15, tak exact hain, to 10^14 ke paas ki pays safe hain. Java `In` reader se padhta hai, kyunki 3 · 10^5 numbers `Scanner` se slow honge.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur dekhte hain kaise 3 rounds 6 writes bante hain, aur pass top pay dhoondhta hai.

[[visual:hike-dry-run]]

Rounds ke baad `d` hai `0 150 -50 0 50 0 -150`. Running total raises 150, 100, 100, 150, 150 deta hai. Shuruaati pays ke saath ye 450, 300, 600, 550, 250 bante hain, aur best 2 baar badalta hai: darzi 1 par aur darzi 3 par.

**Time complexity:** O(n + q). Har round 2 writes leta hai, aur pass `n` kadam. Limits par ye lagbhag `3 · 10^5` kadam hain, darzi-darzi rounds lagaane ke `10^10` ke muqaable.

**Space complexity:** O(n) `a` aur `d` ke liye.

Dilchasp observations:

- **Difference array badlaav deta hai, values nahi.** Shuruaati values waapas jodo, ya aakhir me (`a[i] + run`) ya shuru me (`d[i] = a[i] - a[i - 1]`).
- **Negative `x` ko koi special case nahi chahiye.** Negative `x` ke saath `d[r + 1] -= x` jodta hai, jo theek sahi hai.
- **Jod ke liye 64 bits chahiye,** chahe har input 32 bits me aata ho.
- **Maximum ko 2 faisle chahiye:** wo kahan se shuru ho, aur kaunsa operator use badle.
- **Jeetne wala wo nahi jiska raise sabse bada.** Badlaav aur final values alag sawaal hain.

Humne kaise test kiya:

- Brute force, darzi-darzi rounds lagaakar, har chhota test check karta hai.
- Jin tests me sabse bada raise chhoti pay ko jaata hai, wo `a[i]` bhoolne wale hal ko pakadte hain.
- 10^9 ki pays aur raises jo jodkar 2^31 ke paar jaayein, `int` ko pakadte hain.
- Symmetric tests, jahan same top pay 2 jagah aaye, `>=` ko pakadte hain.
- Sirf cuts wale tests, jahan har final pay negative ho, `best = 0` ko pakadte hain.
- 55000 rounds wale 1-darzi tests sabse badi final pay, lagbhag 5.5 · 10^13, aur 0 se bahut neeche ki ek final pay dete hain.

Aam galtiyan:

- Sabse badi final pay ki jagah sabse bada raise chunna.
- `d`, running total ya pay ko `int` me rakhna.
- `>=` use karna aur tie par aakhri darzi print karna.
- Jab pays negative ho sakti hain tab best 0 se shuru karna.
- `d[r] -= x` likhna, ya `d` ko 1 box chhota banana.

Is chapter ke related problems: `bus-route-boarding` (wahi range update 0 se, har value print karna), `festival-lights-on` (wahi difference array, jahan har range jodne ke bajaye toggle karti hai), aur `updates-then-range-queries` (pehle range updates, phir final array ke range sums).

Interview follow-ups:

- **Agar maalik top 3 darzi chahe?** Final pays waise hi banao, phir ek pass me 3 best rakho, ya (pay, number) pairs ko O(n log n) me sort karo.
- **Agar maalik sabse kam pay bhi chahe?** Usi pass me ek doosra running minimum rakho.
- **Agar round "pay ko 2 se guna karo" ho sake?** Difference array me jod aur guna mix nahi hote. Iske liye lazy segment tree chahiye, course me bahut aage.
- **Agar har round ke baad "abhi sabse zyada pay kiski?" ka jawab dena ho?** Har jawab ko naya pass chahiye, O(n · q). Range add aur range maximum wala segment tree har round ka jawab O(log n) me deta hai.
- **Agar `n` 10^9 tak ho aur sirf kuch darziyon ki shuruaati pay alag ho?** Rounds aur pays ke change points ek sorted map me rakho aur unhe sweep karo.

**Revision card:** `n + 2` boxes ke saath `d[l] += x`, `d[r + 1] -= x`; pass: `run += d[i]`, `pay = a[i] + run`; 64-bit; best sabse neeche se shuru; sirf `>` par badlo; O(n + q).

**Difference array batata hai ki har value kitni badli; jawab ko phir bhi chahiye ki har value kahan se shuru hui, jod ke liye kaafi bada type, aur ek operator jo tie ka niyam jaanta ho.**
