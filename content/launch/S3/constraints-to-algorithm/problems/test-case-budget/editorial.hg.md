## Samasya

**Ek O(n²) hal size n ke test par theek n · n kadam chalta hai. Judge file ke saare tests ek ke baad ek chalata hai, aur kul 10^8 kadam deta hai. Kul kadam print karo, aur phir YES agar wo zyada se zyada 10^8 hain, warna NO.**

```
Input:
3
100 2000 5000

Output:
29010000
YES
```

3 tests ki keemat 100 · 100 = 10000, 2000 · 2000 = 4000000 aur 5000 · 5000 = 25000000 kadam hai. Milakar 29010000, jo 10^8 ke kaafi andar hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Koi bhi O(n²) code likhne se pehle yahi jaanch karni chahiye. Lesson ki table kehti hai ki O(n²) lagbhag n = 5000 se 10^4 tak theek hai. Ek file me kai tests hon, to sabki keemat jodni padti hai.

Statement ko tod kar dekho:

- **Ek test ki keemat n · n kadam.** Size 3000 ka test 9000000 kadam leta hai, 3000 nahi.
- **Har test chalta hai.** File ki keemat saare tests ka jod hai, sabse bade test ki keemat nahi.
- **Budget 10^8, aur "zyada se zyada".** Theek 10^8 ka total bhi YES hai.

Hal pata nahi, par dhaancha pata hai:

```
budget(n_1, ..., n_t) -> total steps, then YES or NO
```

### Input ke sawaal

- Kitne tests? **1 se 10^4.**
- Ek test kitna bada? **n = 10^5 tak.** Tab n · n = 10^10.
- Kya test bahut chhota ho sakta hai? **Haan, n = 1 ki keemat 1 kadam.**

### Output ke sawaal

- Sabse bada total kitna? **10^4 · 10^10 = 10^14**, jab har test me n = 10^5.
- Kya ye 32-bit `int` me aata hai? **Nahi.** `int` 2147483647 par ruk jaata hai, lagbhag 2.1 · 10^9.
- Kya ek n · n bhi `int` me aata hai? **Sirf n = 46340 tak.** 46341 · 46341 = 2147488281 pehle hi bahut bada hai.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 10000` → 10^8 → YES.

**Kyun ye example?** Ye theek budget par baitha hai. Jo program "zyada se zyada" ki jagah "se kam" jaanchta hai wo NO print karta hai aur galat hai.

**Example 2:** `n = 8000, 8000` → 64000000 + 64000000 = 128000000 → NO.

**Kyun ye example?** Har test akela budget me aata hai. Dono milkar nahi aate. Ye un sabko pakadta hai jo sirf sabse bada test dekhte hain.

**Example 3:** `n = 65536` → 4294967296 → NO.

**Kyun ye example?** 65536 · 65536 = 2^32. 32-bit `int` me ye ghoom kar theek 0 ban jaata hai, aur `int` wala program "0" aur YES print karta hai. Galat type crash nahi karta; jhooth bolta hai.

Chalo 4 tests par chalte hain: 6000, 5000, 4000 aur 7000.

- Shuru: total = 0.
- Size 6000: 36000000 kadam, total = 36000000.
- Size 5000: 25000000 kadam, total = 61000000.
- Size 4000: 16000000 kadam, total = 77000000.
- Size 7000: 49000000 kadam, total = 126000000.
- 126000000, 10^8 se zyada hai, isliye jawab NO.

Sabse bada test, 7000, sirf 49000000 kadam leta hai. Ye 10^8 se kam hai, par poori file nahi.

Observations:

- File ki keemat **n_1² + n_2² + … + n_t²** hai.
- Har test par ek guna aur ek jod chahiye.
- Total 64-bit hona chahiye, aur har square bhi.

### Brute force

Sabse seedha tareeka hai kadam sach me ginna: O(n²) hal ka double loop chalao aur har kadam par 1 jodo.

```
total = 0
for each test n:
    repeat n times:
        repeat n times:
            total = total + 1
```

Pehle iske kadam gino. Ye theek utne kadam chalta hai jitna total hai, 10^14 tak. Har second 10^8 kadam ke hisaab se ye 10^6 seconds hain, lagbhag 11 din. Thoda smart ginna, jo n ko n baar jodta hai, bhi har test O(n) hai, kul 10^9 kadam tak: lagbhag 10 seconds. Dono bahut dheeme hain.

> **Note:** Hamare apne program ko bhi wahi 10^8 ka rule paas karna hai. Input me t ≤ 10^4 numbers hain, to O(t) kaam swabhavik target hai: 10^4 kadam kuch bhi nahi.

### Optimal

Har square ek guna se nikalo aur jod do:

```
total = 0
for each test n:
    total = total + n * n
print total
print YES if total <= 10^8 else NO
```

Ye har test O(1) aur kul O(t) hai.

Lalchane wala galat raasta hai sirf sabse bada test dekhna: "sabse bade test me n = 8000 hai, aur 8000 · 8000 = 6.4 · 10^7, 10^8 se kam hai, to paas". **Lekin ye galat jawab deta hai!** Judge sabse bade test ke baad rukta nahi. Wo sabko chalata hai, aur unka time judta hai. 8000 ke 2 tests ke saath file 1.28 · 10^8 kadam leti hai.

> **Note:** Java me `long total` kaafi nahi hai. Agar `n` ek `int` hai, to `n * n` 32 bit me hota hai aur jodne se pehle hi ghoom jaata hai. `n` ko `long` me padho, ya `(long) n * n` likho. C++ me bhi yahi niyam: `1LL * n * n`, ya `long long n`.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `total` 64-bit hai (C++ me `long long`, Java me `long`)?
- Kya har square 64 bit me banta hai, sirf wahan rakha nahi jaata?
- Kya check `total <= 10^8` hai, "zyada se zyada" wala, "se kam" wala nahi?
- Kya hum 2 lines print karte hain: pehle total, phir faisla?

[[code-tabs]]

> **Note:** JavaScript me plain number 2^53 tak exact hai, lagbhag 9 · 10^15. Yahan total zyada se zyada 10^14 hai, isliye `BigInt` ki zaroorat nahi.

## Jaancho aur seekho

Chalo code ko walk wale 4 tests par chalate hain aur total badhta dekhte hain.

[[visual:budget-dry-run]]

**Time complexity (samay):** O(t), zyada se zyada 10^4 guna aur jod. Kadam ginne wala brute force O(n_1² + … + n_t²) tha, 10^14 kadam tak.

**Space complexity:** O(1). Hum sizes store nahi karte; har ek aate hi jod dete hain.

Dilchasp observations:

- **Har test paas ho tab bhi jod fail ho sakta hai.** Isiliye contest problems kehte hain "saare tests ka n ka sum … se zyada nahi". Wahi vaada total ko chhota rakhta hai.
- **Squares tez badhte hain.** n double karo to ek test 4 guna mehnga. n = 10^5 wala ek test akela poore budget ka 100 guna leta hai.
- **Squares ka sum zyada se zyada (n ka sum) guna (sabse bada n) hai.** Agar problem vaada kare ki n ka sum zyada se zyada 2 · 10^5 hai, to O(n²) ka sabse bura case ek hi test 2 · 10^5 ka hai, jo 4 · 10^10 kadam leta hai.

Humne kaise test kiya:

- Theek 10^8 ka total, aur 10^8 + 1 ka.
- Aisi files jahan har test akela fit hota hai par sum nahi.
- 46340 se upar ke sizes, jahan n · n `int` ke paar jaata hai, aur 65536, jahan ye ghoom kar 0 ban jaata hai.
- Size 10^5 ke 10^4 tests, sabse bada total.

Aam galtiyan:

- Sirf sabse bada test jaanchna.
- Total `int` me rakhna, ya `int` ka square karna.
- `<=` ki jagah `<` lena.

Is chapter ke related sawaal: `operations-to-seconds` (operations ki ginti ko seconds me badlo) aur `many-small-tests` (asli problem me test cases ka sum).

Interview follow-ups:

- Agar hal O(n log n) hota? Tab har test lagbhag n · log₂ n kadam leta hai, aur tum wo jodte ho. n = 10^5 par ye lagbhag 1.7 · 10^6 kadam hai, to aise 10^4 tests bhi sirf 1.7 · 10^10 lete hain. 1 second ke liye ye bahut zyada hai, par us size ke 50 tests, lagbhag 8.5 · 10^7 kadam, fit ho jaate.
- Agar time limit 2 seconds hoti? Tab budget lagbhag 2 · 10^8 hai, aur sirf check ka constant badalta hai.

**Revision card:** file ki keemat = n_1² + … + n_t²; har test jodo, sirf sabse bada nahi; 64-bit total aur 64-bit squares; YES jab total zyada se zyada 10^8 ho.

**Judge har test ginta hai, isliye algorithm chunne se pehle har test gino.**
