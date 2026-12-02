## Samasya

**Subah ki list me `n` parcel codes hain. Shaam ki list me wahi codes hain aur theek 1 extra code, aur dono lists shuffled hain. Codes repeat ho sakte hain, aur 10^18 tak jaate hain. Extra code print karo.**

```
Input:
4
12 7 30 7
7 41 30 12 7

Output:
41
```

Subah ki list me 12, 7, 30 aur 7 hain. Shaam ki list me 7, 41, 30, 12 aur 7 hain. Subah ka har code abhi bhi wahan hai, dono 7 bhi, aur 41 naya hai. To extra code 41 hai.

## Samasya samjho

Seedhe code par mat koodo. 2 lists ki saaf tasveer hume un jaalon se bachaati hai jo is problem me chhupe hain.

Shakal seedhi hai: **2 lists andar, 1 number bahar.**

```
morning: n codes  -> evening: the same n codes + 1 extra, in any order -> print the extra
```

Ab statement ka har shabd dhyaan se padho.

- **"Wahi codes"** ka matlab wahi **multiset**: agar subah ki list me 7 do baar hai, to shaam ki list me kam se kam do baar hai.
- **"Aur theek 1 extra code"** ka matlab shaam ki list me `n + 1` codes hain, aur subah ke codes hataane par 1 code bachta hai.
- **"Shuffled"** ka matlab ek list ki position `k` ka doosri list ki position `k` se koi lena-dena nahi.
- **"Codes repeat ho sakte hain"** sabse zaroori hai. Extra code **aisa code ho sakta hai jo list me pehle se hai.** Agar subah ki list `5 9 5` hai aur shaam ki `9 5 5 5`, to extra parcel ka code 5 hai. Ye "naya code" nahi; ye "kisi code ki 1 aur copy" hai.

> **Note:** "Extra wala dhoondo" sunne me "wo code dhoondo jo doosri list me nahi" jaisa lagta hai. Repeats ke saath ye alag sawaal hain. Tool chunne se pehle poochho: kya jawab aisi value ho sakti hai jo doosri list me bhi ho? Yahan, haan.

### Input ke sawaal

- Subah kitne codes? **1 se 2 · 10^4 tak.** Shaam ki list me 1 zyada.
- Ek code kitna bada? **1 se 10^18 tak.** Ye lagbhag 2.1 · 10^9 ki `int` limit se upar hai, to codes ko C++ me `long long` aur Java me `long` chahiye.
- Kya codes repeat hote hain? **Haan,** dono lists me.
- Kya lists sorted hain? **Nahi.** Koi bhi order.

### Output ke sawaal

- Kya hamesha jawab hai? **Haan,** theek 1 extra code.
- Kya 2 sahi jawab ho sakte hain? **Nahi.** Extra copy ki 1 code value hai.

Chhote sawaal, par in me se 2 plan badalte hain: 64-bit size, aur repeats.

## Hal tak pahuncho

Pehle 3 examples dekhte hain.

**Example 1:** subah `12 7 30 7`, shaam `7 41 30 12 7` → `41`.

**Kyun ye example?** Ye chhota hai, isme ek repeat hai (7 do baar) jo sahi se cancel hona chahiye, aur extra code naya hai. Isi ko hum dry run me trace karenge.

**Example 2:** subah `5 9 5`, shaam `9 5 5 5` → `5`.

**Kyun ye example?** Extra parcel ka code pehle se maujood hai. "Shaam ke wo codes jo subah ki list me nahi" yahan khaali hai, to set par tika har idea toot jaata hai.

**Example 3:** subah `1000000000000000000 3000000000`, shaam `3000000000 999999999999999999 1000000000000000000` → `999999999999999999`.

**Kyun ye example?** Codes bahut bade hain. Har code `2^31` se upar hai, to 32-bit totals wrap hote hain, aur codes ka jod `int` se bahut aage hai.

Example 1 par index 0 se shuru karte hain aur waise karte hain jaise ek clerk karega: shaam ka har code lo aur use subah ki list me dhoondo, jo match ho use kaat do.

- Shaam `7`: subah index 1 par mila, kaat do. Bache: `12 30 7`.
- Shaam `41`: bache huon me nahi. **Yahi extra hai.**
- (Jaanch ke liye aage chalo.) Shaam `30`: mila, kaat do. Bache: `12 7`.
- Shaam `12`: mila. Bache: `7`.
- Shaam `7`: mila. Bache: kuch nahi.

To 41 extra hai. Example 2 me bhi yahi tareeka chalta hai: `9` match, `5` match, `5` match, aur aakhri `5` ko match karne ke liye kuch nahi bacha. Kaatna repeats sambhaal leta hai, kyunki har copy ek baar match hoti hai.

Observations:

- **Hume har code dekhna padega.** Extra wala shaam ki list me kahin bhi ho sakta hai, to har tareeka saare `2n + 1` codes padhta hai: kam se kam O(n).
- **Order se fark nahi padta**, to jawab sirf is par depend kar sakta hai ki **har code har list me kitni baar aata hai**.
- **Har code value ke liye shaam ki ginti subah ki ginti hai, sirf 1 value ke liye wo 1 zyada hai.** Wahi value jawab hai.
- **Jo code dono lists me hai wo "jodi" me hai.** Agar koi aisa operation ho jisme jodi khud ko mita de, to sirf extra bachega.

### Brute force

Kaatne wala tareeka, code me: shaam ke har code ke liye gino ki wo shaam ki list me aur subah ki list me kitni baar aata hai. Jis code ki shaam me 1 zyada ginti hai wahi jawab hai.

```
for each code c in evening:
    cntB = number of times c appears in evening
    cntA = number of times c appears in morning
    if cntB == cntA + 1: print c and stop
```

Ye saaf taur par sahi hai: ye observations ka theek niyam check karta hai. Ye kitna slow hai? Shaam ke `n + 1` codes me se har ek ke liye ye `2n + 1` codes scan karta hai. `n = 2 · 10^4` par ye lagbhag `2 · 10^4 · 4 · 10^4 = 8 · 10^8` comparisons hain. C++ shayad kuch seconds me nikaal le, Python nahi. Aur ye ek aise sawaal ke liye bahut kaam hai jiska 1-pass jawab hai.

Hamara `brute.py` yahi idea ek dictionary (`Counter`) se karta hai: shaam ke har code ko gino, subah ki gintiyan ghatao, aur wo code print karo jiski ginti 1 bachti hai. Ye O(n) time hai par O(n) memory.

Ab auzaar ke thaile se tools ek-ek karke aazmaate hain.

**Idea 1: dono lists sort karo.** Sort ke baad, 2 lists position by position match karti hain jab tak extra code shaam ki list ko 1 jagah right na dhakel de. Pehli position `k` jahan `A[k] != B[k]`, jawab `B[k]` deti hai; agar aisi position nahi, to extra aakhri code `B[n]` hai. Ye O(n log n) hai. **Lekin ek lalchaane wali chook galat jawab deti hai!** Agar sirf subah ki list sort karo, jaisa ek learner ka solution karta hai, to shaam ki list abhi bhi shuffled hai. Example 2 par sorted subah `5 5 9` aur shaam `9 5 5 5` position 0 par mismatch hote hain aur 9 print hota hai. Seekh: position-by-position comparison tabhi matlab rakhta hai jab **dono** lists same order me hon.

**Idea 2: set difference.** "Shaam ka wo code print karo jo subah ke set me nahi." Example 1 par ye 41 print karta hai. **Par Example 2 par ye fail hota hai:** dono sets `{5, 9}` hain, difference khaali hai, aur khaali set par Python ka `pop()` crash hota hai. Seekh: set bhool jaata hai ki kitni copies hain. Jab gintiyan maayne rakhein, to gintiyan use karo, set nahi.

**Idea 3: jod.** Shaam ka total minus subah ka total theek extra code hai, kyunki har jodi wala code ek baar juda aur ek baar ghata:

```
extra = (B[0] + ... + B[n]) - (A[0] + ... + A[n - 1])
```

Ye repeats sambhaalta hai aur O(1) memory leta hai. Jaal size ka hai. 10^18 ke 2 · 10^4 codes ka jod 2 · 10^22 hai, jo 64-bit `long` (lagbhag 9.2 · 10^18) se zyada hai. Tab kya hota hai ye language par depend karta hai:

- **Java** me `long` arithmetic ka modulo `2^64` wrap hona tay hai. Dono totals wrap hote hain, par unka **difference** modulo `2^64` abhi bhi sahi hai, aur kyunki asli jawab 1 aur 10^18 ke beech hai, print hui value sahi hai. Ye bahut logon ko chaunkaata hai.
- **C++** me signed `long long` ka overflow **undefined behaviour** hai. Aam taur par ye waise hi wrap hota hai, par compiler ko maanne ki chhoot hai ki ye kabhi nahi hota. Agar ye raasta lo to totals ke liye `unsigned long long` use karo; unsigned arithmetic ka wrap tay hai.
- **32-bit** totals, jaise `int`, ke saath jawab sirf modulo `2^32` sahi hai. Hamara galat Java solution totals `int` me rakhta hai (aur Java ka `+=` chupchaap har `long` ko `int` me kaat deta hai), to Example 3 ek chhota galat number print karta hai.

To jod dhyaan se karo to chalta hai, par galat karna aasaan hai. Kya koi aisa operation hai jo bina kisi carry ke cheezon ko jodi me milaaye?

### Optimal

Haan: **XOR**. Iske 3 facts hi hume chahiye:

- `x ^ x = 0`: khud ke saath XOR kiya code gayab ho jaata hai.
- `x ^ 0 = x`: 0 ke saath XOR kuch nahi badalta.
- XOR **commutative aur associative** hai: values ka order maayne nahi rakhta, to shuffle maayne nahi rakhta.

Dono lists ke saare `2n + 1` codes ko ek saath XOR karo. Barabar codes ko group karo. Jo code subah `c` baar aur shaam `c` baar aata hai wo kul `2c` baar aata hai: ek even number, to copies jodiyon me 0 tak cancel hoti hain. Extra code ki value `2c + 1` baar aati hai: odd number, to 1 copy bachti hai. Baaki sab 0 hai, aur `0 ^ extra = extra`.

Ise dekhne ka ek doosra tareeka hai, bit by bit. **XOR har bit position me modulo 2 jod hai, bina carry ke.** Bit `b` ke liye gino ki `2n + 1` codes me se kitno me bit `b` set hai. Har jodi wala code us ginti me even hissa jodta hai; sirf extra code use odd bana sakta hai. To XOR ka bit `b` theek extra code ka bit `b` hai. Kyunki carry nahi hai, koi bit kabhi upar ki jagah me nahi rissta, aur **kuch overflow nahi ho sakta**: `2^60` se neeche ke numbers ka XOR phir `2^60` se neeche hai (10^18 < 2^60).

Chalo bit wala nazariya Example 2 par check karte hain, jahan jawab ek maujood code ko dohraata hai. 7 codes me paanch 5 aur do 9 hain. `5 = 0101` aur `9 = 1001`. Har bit me 1s gino:

- **Bit 0:** 5 aur 9 dono me hai, to saare 7 codes me. 7 odd hai, to jawab ka bit 0 1 hai.
- **Bit 1:** kisi code me nahi. 0 even hai, to bit 1 0 hai.
- **Bit 2:** sirf 5s me hai, unme se 5. Odd, to bit 2 1 hai.
- **Bit 3:** sirf 9s me hai, unme se 2. Even, to bit 3 0 hai.

Jawab `0101 = 5` hai. 9 ki 2 copies ne koi nishaan nahi chhoda, aur 5 ki odd copy ne apne bits diye. "Naye codes" wale kisi idea ki zaroorat nahi padi.

> **Note:** Agar kabhi kisi code ka bit `b` mask se check karo, to mask 64-bit hona chahiye: C++ me `1LL << b` aur Java me `1L << b`. Codes bits 59 tak use karte hain, aur plain `1 << b` ek 32-bit `int` hai: C++ me `b ≥ 31` par undefined behaviour, aur Java me `1 << (b % 32)`. XOR solution ko kabhi mask nahi chahiye, jo use pasand karne ki ek aur wajah hai.

Example 1 ko binary me chalaate hain. `12 = 1100`, `7 = 111`, `30 = 11110`, `41 = 101001`. `acc = 0` se shuru karo aur pehle subah ki list, phir shaam ki list se guzro:

```
morning:  0 ^ 12 = 12    12 ^ 7 = 11    11 ^ 30 = 21    21 ^ 7 = 18
evening: 18 ^ 7  = 21    21 ^ 41 = 60   60 ^ 30 = 34    34 ^ 12 = 46    46 ^ 7 = 41
```

Beech ki values random lagti hain, aur ye theek hai: XOR sirf **aakhri** value ka vaada karta hai. Saare 9 codes ke baad `acc = 41`. Example 2 par: `5 ^ 9 ^ 5 = 9`, phir `9 ^ 9 ^ 5 ^ 5 ^ 5 = 5`. 5 ki 4 copies 2 jodiyon me cancel hoti hain, 5th bachti hai. Example 3 par 2 jodi wale codes cancel hote hain aur `999999999999999999` bachta hai, kahin koi overflow nahi.

**Ye sahi kyun hai?** Maano `T` saare `2n + 1` codes ka XOR hai. Kyunki XOR commutative aur associative hai, hum unhe aise reorder kar sakte hain ki barabar codes saath khade hon. Jo code value `v` even baar aati hai, uski copies ka XOR 0 hai. Shaam ki list me theek 1 value ki 1 copy zyada hai, extra code `e`, to `e` hi akeli value hai jiski kul ginti odd hai, aur uski copies ka XOR `e` hai. To `T = 0 ^ 0 ^ ... ^ e = e`.

**C++: `long long` me 1 accumulator.**

```cpp
int n;
cin >> n;
long long acc = 0;
for (int k = 0; k < n; k++) {
    long long v;
    cin >> v;
    acc ^= v;
}
for (int k = 0; k <= n; k++) {
    long long v;
    cin >> v;
    acc ^= v;
}
cout << acc << "\n";
```

**Java: wahi `long` ke saath.**

```java
int n = in.nextInt();
long acc = 0;
for (int k = 0; k < n; k++) acc ^= in.nextLong();
for (int k = 0; k <= n; k++) acc ^= in.nextLong();
System.out.println(acc);
```

Hum lists kabhi store nahi karte. Ek code padho, use XOR me milaao, aur bhool jao. Ye O(1) memory hai, jiski barabari sort, set aur dictionary nahi kar sakte.

## Code likho

Agar XOR ke facts saaf hain, to program kuch lines ka hai. Pehle sanity checks:

- Kya accumulator 64-bit (`long long` / `long`) hai aur 0 se shuru hota hai?
- Kya shaam ka loop `n + 1` codes padhta hai, `n` nahi?
- Kya codes `nextLong` / `long long` se padhe jaate hain, `int` se nahi?
- Kya tareeka tab bhi chalta hai jab extra code kisi maujood code ko dohraata hai? (XOR: haan. Set: nahi.)

[[code-tabs]]

Saare 5 programs `2n + 1` codes ko 1 accumulator me XOR karte hain aur use print karte hain. C++, Java aur C 64-bit integers use karte hain. JavaScript numbers sirf `2^53` tak exact hain, lagbhag 9 · 10^15, aur codes 10^18 tak jaate hain, isliye JavaScript program har code ko `BigInt` ki tarah padhta hai aur `BigInt` values par `^` se XOR karta hai. Python integers ki koi size limit nahi.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur accumulator ko dekhte hain.

[[visual:extra-parcel-dry-run]]

Subah ke codes `acc` ko 18 tak le jaate hain; shaam ke codes use 21, 60, 34 aur 46 se hote hue 41 tak le jaate hain. Har wo code jo dono lists me tha do baar XOR hua aur gayab ho gaya.

**Time complexity:** O(n): har code par 1 XOR, kul `2n + 1`, limit par lagbhag 4 · 10^4 steps. **Space complexity:** O(1): 1 accumulator, koi list nahi.

Jo tareeke mile unki tulna:

| Method | Time | Memory | Repeats? | Overflow risk |
|---|---|---|---|---|
| count each code | O(n^2) | O(n) | yes | none |
| sort both | O(n log n) | O(n) | yes | none |
| set difference | O(n) | O(n) | **no** | none |
| sum difference | O(n) | O(1) | yes | **yes** |
| XOR | O(n) | O(1) | yes | none |

Dilchasp observations:

- **XOR bina carry ka jod hai.** Har bit modulo 2 juda jaata hai, to jodiyan cancel hoti hain aur kuch overflow nahi hota.
- **XOR ke liye order kabhi maayne nahi rakhta,** to "shuffled" ki koi keemat nahi.
- **Sets gintiyan bhool jaate hain.** Jab bhi jawab aisi value ho sakti hai jo doosri list me bhi hai, set galat tool hai.
- **Wrap hone wala jod bhi sahi ho sakta hai.** Java me `long` modulo `2^64` wrap hota hai, aur 2 wrapped totals ka difference sahi hai jab jawab fit ho. C++ me wahi tay wrap paane ke liye `unsigned long long` use karo.

Humne kaise test kiya:

- `Counter` wale brute force ne har chhota test check kiya.
- Wo tests jahan extra code kisi maujood code ko dohraata hai, ya jahan har code same value hai, set difference ko todte hain.
- Wo tests jahan har code kam se kam `2^31` hai, 32-bit totals ko todte hain.
- Wo tests jahan extra code pehle, aakhir me, ya shuffled list me kahin bhi hai, "sirf ek list sort karo" wale walk ko todte hain.
- 10^18 ke paas ke `n = 2 · 10^4` codes wale tests input ko lagbhag 800 KB bana dete hain aur padhne ki speed check karte hain.

Aam galtiyan:

- Set use karna, aur repeat hue code ki extra copy kho dena.
- Sirf 1 list sort karna, ya 2 shuffled lists ko position by position compare karna.
- Totals ko `int` me rakhna, ya codes `nextInt` se padhna.
- Shaam ke sirf `n` codes padhna, to aakhri kabhi dikhta hi nahi.
- JavaScript me `2^53` se upar ke codes ke liye plain numbers use karna.

Interview follow-ups:

- **Agar extra parcel kahin bhi ho sakta hai aur subah ka 1 parcel gayab bhi hai?** Tab XOR `extra ^ missing` deta hai. Codes ko kisi aise bit se baanto jo us value me 1 hai aur har group ka XOR lo: isse dono milte hain. Ye agle chapter ki trick hai.
- **Agar har code theek 3 baar aaye sivaay 1 ke?** XOR fail hota hai, kyunki 3 copies 1 copy chhodti hain. Har bit ko modulo 3 gino: ye is chapter me `thrice-seen-but-one` hai.
- **Agar lists memory me rakhne ke liye bahut badi hon?** XOR pehle se har code ek baar padhkar bhool jaata hai, to ye stream par chalta hai.
- **Kya C++ me jod wala idea bachaaya ja sakta hai?** Haan, `unsigned long long` ke saath: tab wrap tay hai, aur difference modulo `2^64` sahi hai.

**Revision card:** dono lists ka har code 1 64-bit accumulator me XOR karo; jodiyan cancel hoti hain (`x ^ x = 0`), extra code bachta hai (`x ^ 0 = x`); order aur repeats maayne nahi rakhte; O(n) time, O(1) memory, koi overflow nahi.

**Jab ek ko chhodkar sab kuch jodi me aaye, to XOR jodiyon ko ek doosre ko mitaane deta hai, bina carry, bina overflow aur bina memory ke.**
