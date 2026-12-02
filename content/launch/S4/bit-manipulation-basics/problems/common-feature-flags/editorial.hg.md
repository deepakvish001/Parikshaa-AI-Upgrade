## Samasya

**`n` feature masks diye hain (bits 0 se 29). Sabka AND, sabka OR, aur kitne features theek 1 student ke on hain, ye print karo.**

```
Input:
4
13 7 5 12

Output:
4 15 1
```

Binary me masks `1101`, `0111`, `0101` aur `1100` hain. Sirf feature 2 saare 4 students ke liye on hai, to AND `0100 = 4` hai. 0 se 3 tak har feature kisi na kisi ke on hai, to OR `1111 = 15` hai. Feature 1 akela feature hai jiska theek 1 student hai (doosra wala), to ginti 1 hai.

## Samasya samjho

Turant code par mat koodo. 1 line me 3 sawaal chhupe hain, aur har ek ko apna idea chahiye. Chalo unhe alag karte hain.

Mask 30 switches ki ek row hai. **`a[i]` ka bit `b` 1 hai jab student `i` ke liye feature `b` on ho**, bits 0 se gine hue. To input ko ek table ki tarah sochna madad karta hai: `n` rows (students) aur 30 columns (features), har cell 0 ya 1. 3 jawab **columns** ke baare me hain:

- **AND:** wo columns jo **har** row me 1 hain. Mask ki tarah.
- **OR:** wo columns jo **kam se kam 1** row me 1 hain. Mask ki tarah.
- **Ginti:** un columns ki ginti jo **theek 1** row me 1 hain. Seedha number, mask nahi.

Aise dekho to har column alag hai. Feature 3 me jo hota hai wo feature 7 ko kabhi chhoota nahi. AND, OR aur XOR ki yahi khaas baat hai: wo **bit-bit** kaam karte hain, jod ki tarah bits ke beech koi carry nahi.

Chalo example par column-column check karte hain:

- feature 0: students 1, 2, 3 ke paas. 3 students.
- feature 1: sirf student 2. 1 student.
- feature 2: saare 4 students.
- feature 3: students 1 aur 4. 2 students.

AND me sirf feature 2: 4. OR me features 0 se 3: 15. Theek 1 student: sirf feature 1. Ginti 1.

Hal ka dhaancha, hal jaanne se pehle:

```
read the n masks
all_and = features in every mask
any_or  = features in some mask
once    = number of features in exactly 1 mask
print all_and any_or once
```

Code abhi nahi pata, par ye pata hai ki har jawab columns ka ek sawaal hai.

> **Note:** Interview me zor se bolo ki har output kya hai: mask ya ginti. Yahan pehle 2 masks hain (hum wo number print karte hain jiske bits features hain), aur teesra features ki ginti hai. Inhe mila dena aasaan galti hai.

### Input ke baare me sawaal

- Kitne students? **1 se 5 · 10^4 tak.**
- Kitne features? **30, 0 se 29 tak numbered.**
- Mask kitna bada? **0 se 2^30 - 1 = 1073741823 tak.** Ye 32-bit `int` me aata hai, bits 30 aur 31 hamesha 0.
- Kya mask 0 ho sakta hai? **Haan.** Jis student ka kuch on nahi, wo AND ko 0 bana deta hai.

### Output ke baare me sawaal

- Kya AND 0 ho sakta hai? **Haan,** aksar: wo 0 hai jab har feature kam se kam 1 student ke liye off ho.
- Kya ginti 0 ho sakti hai? **Haan,** jab har feature ke 0 ya kam se kam 2 students hon.
- Ginti kitni badi ho sakti hai? **Zyada se zyada 30.**
- Kya output unique hai? **Haan.**

Chhote sawaal, par inme se 1 bahut maayne rakhta hai: hamesha kam se kam 1 student hai, to AND ek asli mask se shuru ho sakta hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `13 7 5 12` → `4 15 1`.

**Kyun ye example?** 4 features me se har ek ke students ki ginti alag hai: 3, 1, 4 aur 2. To ye har case ek saath test karta hai: "sab", "theek 1", "2" aur "3". Yahi wo example hai jo XOR wala idea todta hai, jaise hum dekhenge.

**Example 2:** `1073741823` → `1073741823 1073741823 30`.

**Kyun ye example?** 1 student jiske saare 30 features on hain. 1 student ke saath AND aur OR dono wahi mask hain, aur har on feature ka theek 1 student hai. Ye feature 29, sabse upar wala, bhi check karta hai, jise galat seema wala loop chhod deta hai.

**Example 3:** `0 6 6 6 1` → `0 7 1`.

**Kyun ye example?** Pehle student ka kuch on nahi, to AND turant 0 hona chahiye. Features 1 aur 2 me se har ek ke 3 students hain, odd ginti, aur feature 0 ka 1. XOR use karne wala hal yahan 1 ki jagah 3 features ginta hai.

Chalo Example 1 par student 1 se shuru karte hain aur 2 aasaan jawab haath se banate hain:

- AND: pehle mask se shuru karo, `1101`. `1101 & 0111 = 0101`. `0101 & 0101 = 0101`. `0101 & 1100 = 0100`. AND 4 hai.
- OR: 0 se shuru karo. `0 | 1101 = 1101`. `1101 | 0111 = 1111`. Phir `1111` hi rehta hai. OR 15 hai.

Ginti ke liye humne upar har column ke students gine: 3, 1, 4, 2. Theek 1 student: 1 feature. Yahi shabdon me brute force hai.

Observations:

- **AND "saare ones" se shuru hota hai, OR 0 se.** Ye wo values hain jo nateeja nahi badalti: `x & all_ones = x` aur `x | 0 = x`. AND ko 0 se shuru karna har bit maar deta, kyunki `0 & x = 0`.
- **Har feature ek alag column hai.** Ginti ka jawab ek baar me 1 bit dekh kar de sakte hain.
- **Ginti ko har feature ke 3 haal alag karne hain:** 0 students, theek 1, aur 2 ya zyada. Har feature ka 1 bit wala mask sirf 2 haal rakh sakta hai. To 1 mask kaafi nahi; 2 masks kaafi hain.
- **Har number 2^30 se neeche hai,** to har jagah 32-bit integers kaafi hain.

### Brute force

Seedha tareeka har feature ke students ginta hai.

```
all_and = 0, any_or = 0, once = 0
for b = 0 to 29:
    users = number of i with bit b of a[i] equal to 1
    if users == n:  all_and = all_and + 2^b
    if users >= 1:  any_or = any_or + 2^b
    if users == 1:  once = once + 1
print all_and, any_or, once
```

Ye saaf sahi hai: ye column table hai, column-column padhi hui.

Kya ye bahut dheema hai? Ye `30 · n` bit checks karta hai, zyada se zyada `30 · 5 · 10^4 = 1.5 · 10^6`. Ye har bhasha me tez hai. To brute force bahut dheema nahi; imaandaar aur seedha hai. Iski kamzor jagah loop ki seema hai: `b < 29` ya `b <= 28` chupchaap feature 29 gira deta hai. Ise hum checker ki tarah rakhte hain, `brute.py`, aur aisa pass dhoondhte hain jo akele bits ki jagah poore masks use kare.

> **Note:** Jab numbers ke bits ki ginti chhoti aur fixed ho, to bits par loop aksar kaafi hota hai. Neeche wala bit-parallel version seekhne laayak hai kyunki yahi trick ("once" aur "twice" ke liye 2 masks) mushkil problems me wapas aati hai.

### Optimal

AND aur OR har ek 1 line hai:

```
all_and = a[0]
any_or  = 0
for each mask m:
    all_and = all_and & m
    any_or  = any_or | m
```

Ab ginti. Bahut logon ke mann me pehla idea XOR aata hai, kyunki chapter ne sikhaaya ki `x ^ x = 0`: "XOR jodiyon ko cancel karta hai, to jo bachta hai wo ek baar aaya".

**Lekin ye galat jawab hai!** Chalo Example 1 par aazmaate hain: `1101 ^ 0111 = 1010`, `1010 ^ 0101 = 1111`, `1111 ^ 1100 = 0011`. XOR `0011` hai, jisme 2 bits hain: features 0 aur 1. Par feature 0 ke **3** students hain. XOR "theek 1" ka jawab nahi deta; wo "**odd ginti**" ka jawab deta hai. XOR ka ek bit 1 hai jab column me 1, 3, 5, ... ones hon. 3 students ke saath unme se 2 cancel hote hain aur teesra bach jaata hai. Seekh: XOR ginti ki **parity** rakhta hai, ginti nahi. Ye "har value do baar aati hai sivaay ek ke" me chalta hai, aur jaise hi koi value 3 baar aa sake, fail hota hai.

To hume har feature ke liye "1" ko "2 ya zyada" se alag karna hai, parallel me. Hum **2 masks** rakhte hain:

- `seen`: wo features jo ab tak ke students me se **kam se kam 1** ke paas hain.
- `more`: wo features jo ab tak ke students me se **kam se kam 2** ke paas hain.

Jab naya mask `m` aata hai:

```
more = more | (seen & m)
seen = seen | m
```

`seen & m` wo features hain jo is student ke paas hain **aur** jo pehle kisi ke paas the. Un features ke ab kam se kam 2 students hain, to wo `more` me judte hain. Phir student ke features `seen` me judte hain. **Kram maayne rakhta hai:** agar hum pehle `seen` badalte, to `seen & m` poora `m` hota, aur har feature apne pehle student par hi `more` me pahunch jaata.

Aakhir me:

```
once = seen & ~more
```

`~more` me un features par 1 hai jinke 2 ya zyada students **nahi** hain. To `seen & ~more` wo features hain jinke kam se kam 1 student hai par 2 nahi: theek 1. Jo ginti hum print karte hain wo `once` me 1 bits ki ginti hai, uska **popcount**. Aur `seen` khud saare masks ka OR hai, to alag `any_or` ki zaroorat nahi.

Chalo Example 1 chalate hain:

- shuru: `seen = 0000`, `more = 0000`, `all_and = 1101`.
- student 1, `m = 1101`: `seen & m = 0000`, to `more = 0000`. `seen = 1101`. `all_and = 1101`.
- student 2, `m = 0111`: `seen & m = 0101`, to `more = 0101`. `seen = 1111`. `all_and = 0101`.
- student 3, `m = 0101`: `seen & m = 0101`, to `more = 0101`. `seen = 1111`. `all_and = 0101`.
- student 4, `m = 1100`: `seen & m = 1100`, to `more = 1101`. `seen = 1111`. `all_and = 0100`.
- aakhir: `once = 1111 & ~1101 = 0010`. 1 set bit.

Hum `4 15 1` print karte hain. Decimal me `more` 0, 5, 5, 13 gaya aur `seen` 13, 15, 15, 15, jo neeche ka dry run dikhata hai.

Example 3 wahi hai jahan XOR fail hota hai, to wahan bhi masks check karte hain. Masks `000`, `110`, `110`, `110`, `001` hain. Pehle student ke baad kuch seen nahi aur AND pehle hi 0 hai. Doosra student `110` ko `seen` me daalta hai. Teesra dono features share karta hai, to `more = 110`. Chautha kuch nahi badalta. Aakhri student ke paas `001` hai, jo `seen` me abhi nahi, to `more` `110` hi rehta hai aur `seen` `111` banta hai. Aakhir me `once = 111 & ~110 = 001`: 1 feature, feature 0. Unhi masks ka XOR `111` hai, 3 features, kyunki features 1 aur 2 me se har ek ke 3 students hain, odd ginti.

**Ye sahi kyun hai?** 1 feature `b` dekho, kyunki saare bits alag hain. Kisi student se pehle bit `b` dono masks me 0 hai. Pehle student par jiske paas `b` hai, `seen` ka bit `b` abhi 0 hai, to `seen & m` me wahan 0 hai aur `more` nahi badalta; phir `seen` ko bit `b` milta hai. Aise doosre student par `seen` ka bit `b` pehle se 1 hai, to `seen & m` me wo hai, aur `more` ko bit `b` milta hai. Uske baad dono bits 1 rehte hain, kyunki OR kabhi bit nahi mitaata. To aakhir me: 0 students matlab `seen = 0`; theek 1 matlab `seen = 1, more = 0`; 2 ya zyada matlab `more = 1`. `seen & ~more` theek beech wala case chunta hai.

**Bits ginna.** 3 acche tareeke hain:

- Loop `while (x != 0) { x = x & (x - 1); count++; }`. `x - 1` sabse neeche wale 1 bit ko 0 aur uske neeche ke zeros ko 1s bana deta hai, to `x & (x - 1)` theek sabse neeche wala 1 bit mitaata hai. Loop har set bit par ek baar chalta hai.
- C++: `unsigned int` ya `int` ke liye `__builtin_popcount(x)` (aur 64 bits ke liye `__builtin_popcountll`).
- Java: `Integer.bitCount(x)` (aur `long` ke liye `Long.bitCount`).

**C++: 1 pass me 3 masks, phir 1 popcount.**

```cpp
int all_and = a[0];
int seen = 0;
int more = 0;
for (int i = 0; i < n; i++) {
    int m = a[i];
    all_and &= m;
    more |= seen & m;
    seen |= m;
}
int once = seen & ~more;
cout << all_and << ' ' << seen << ' ' << __builtin_popcount(once) << '\n';
```

`~more` bits 30 aur 31 bhi set karta hai, par `seen` me wahan 0 hai, to AND unhe phir mita deta hai. Isiliye `seen & ~more` me 29 ke upar kabhi bhatka hua bit nahi hota, aur `int` surakshit hai.

**Java: wahi `Integer.bitCount` ke saath.**

```java
int all_and = a[0];
int seen = 0;
int more = 0;
for (int i = 0; i < n; i++) {
    int m = a[i];
    all_and &= m;
    more |= seen & m;
    seen |= m;
}
int once = seen & ~more;
System.out.println(all_and + " " + seen + " " + Integer.bitCount(once));
```

`all_and` ko `a[0]` se shuru karna saare ones se shuru karne jaisa hai. Agar saare ones pasand hain, to Java aur C++ me `-1` use karo (har bit set), kabhi 0 nahi.

## Code likho

Agar 2 masks saaf hain, to ye hissa chhota hai. Pehle sanity checks:

- Kya AND pehle mask (ya saare ones) se shuru hota hai, 0 se nahi?
- Kya `more` `seen` se **pehle** badalta hai?
- Kya ginti `seen & ~more` ka popcount hai, XOR ka nahi?
- Agar bits par loop hai, to kya loop bit 29 tak pahunchta hai?
- Kya 3 numbers sahi kram me print hue: AND, OR, ginti?

[[code-tabs]]

Saare 5 programs wahi 3 masks ke saath 1 pass karte hain. Python bits ko `bin(once).count("1")` se ginta hai; C aur JavaScript loop `once &= once - 1` use karte hain; C++ `__builtin_popcount` aur Java `Integer.bitCount` use karta hai. JavaScript ke bit operators 32-bit hain, jo theek hai kyunki har mask 2^30 se neeche hai. Java 5 · 10^4 masks `In` reader se padhta hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur `seen` aur `more` ko badhte dekhte hain.

[[visual:flags-dry-run]]

Student 1 `seen` ko 13 se bharta hai. Student 2 uske saath features 0 aur 2 share karta hai, to `more` 5 banta hai. Student 4 feature 3 share karta hai, aur `more` 13 banta hai. Aakhir me sirf feature 1 `seen` me hai par `more` me nahi.

**Time complexity:** O(n). Har mask 4 bit operations leta hai, aur aakhir ka popcount zyada se zyada 30 kadam. Brute force O(30 · n) hai, wo bhi tez, par wo har bit alag dekhta hai.

**Space complexity:** input ke alawa O(1), kyunki hum sirf 3 masks rakhte hain. (Hamare programs masks ko array me rakhte hain, jo O(n) hai; unhe 1-1 padhna bhi chalta.)

Dilchasp observations:

- **AND, OR aur XOR column-column kaam karte hain.** Bits ek doosre ko nahi chhoote, to 1 operation 30 chhote sawaalon ka jawab ek saath deta hai.
- **Har operation ki ek neutral shuruaat hai.** AND saare ones se, OR aur XOR 0 se. Galat wali (0 se AND) jawab mita deti hai.
- **XOR parity ginta hai, "once" nahi.** Ye tabhi sahi hai jab har ginti 1 ya even ho.
- **2 masks har bit ke 3 haal rakhte hain.** `seen` aur `more` milkar har feature ke liye "0", "1" ya "2 ya zyada" batate hain.
- **`x & (x - 1)` sabse neeche ka set bit mitaata hai.** Ise dohraane se set bits gine jaate hain.

Humne ise kaise test kiya:

- Brute force, har column gin kar, har chhote test ko check karta hai.
- Jahan bahut se features ke theek 3 students hain, wo tests XOR wala idea pakadte hain.
- Kam se kam 1 common feature wala har test 0 se shuru hone wala AND pakadta hai.
- Jahan feature 29 ka theek 1 student hai, wo tests 28 par rukne wala bit loop pakadte hain.
- Jahan sabka mask same hai, wo tests ginti 0 check karte hain.
- Bahut se students aur chhote numbers wale tests speed check karte hain.

Aam galtiyan:

- AND ko 0 se shuru karna.
- "Theek 1" ke liye XOR use karna.
- `more` se pehle `seen` badalna.
- Bits par `b < 29` ke saath loop.
- Mask `once` ko uske popcount ki jagah print karna.
- Bhoolna ki mask 0 wala student AND ko 0 bana deta hai.

Is chapter ke related problems: `extra-parcel-code` (jahan XOR sahi auzaar hai, kyunki baaki har code jodi me aata hai), `flip-count-between-codes` (XOR ka popcount), `lamp-row-toggle` (akele bits set, clear aur flip karna), aur `best-and-pair` (2 values ka sabse bada AND, AND ke baare me ek mushkil sawaal).

Interview follow-ups:

- **Kitne features ke theek 2 students hain?** Ek teesra mask jodo, `more3`, "kam se kam 3" ke liye: `more3 |= more & m`, phir `more |= seen & m`, phir `seen |= m`. Theek 2 = `more & ~more3`.
- **Agar masks 64 bits chaude hon to?** C++ me `unsigned long long` aur Java me `long` use karo, `__builtin_popcountll` aur `Long.bitCount` ke saath. Tab koi bhi single-bit mask C++ me `1ULL << b` aur Java me `1L << b` se banana hoga, kyunki 32-bit `int` par `1 << 40` C++ me undefined hai aur Java me count ko wrap kar deta hai.
- **Sabse popular feature kaunsa hai?** Uske liye har feature ki asli ginti chahiye, to wahan har bit ki ginti wala loop (30 counters) sahi auzaar hai.
- **Har value 3 baar aati hai sivaay 1 ke. Use dhoondho.** Har bit ko modulo 3 gino, ya 0, 1, 2 haal ke saath wahi 2-mask idea use karo. Ye is chapter me aage `thrice-seen-but-one` hai.
- **Agar students judte rahein aur har ek ke baad jawab dena ho to?** 3 masks har student par O(1) me badalte hain, to har update ke baad jawab de sakte ho.

**Revision card:** `all_and = a[0]`, phir `&= m`; `seen |= m` hi OR hai; `seen |= m` se pehle `more |= seen & m`; ginti = popcount(`seen & ~more`); "theek 1" ke liye kabhi XOR nahi; O(n).

**XOR sirf odd ya even jaanta hai; jab sawaal "theek ek baar" ho, to har bit ko 2 masks ki yaadasht do aur unhe 0, 1 ya bahut bolne do.**
