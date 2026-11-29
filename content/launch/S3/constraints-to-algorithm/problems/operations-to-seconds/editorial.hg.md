## Samasya

**Ek program ko `c` simple operations chahiye aur lab machine 1 second me `s` operations karti hai. Time poore seconds me gina jaata hai, aur second ka ek hissa bhi poora second ginta hai. Har program ke liye batao wo machine ko kitne seconds tak rokta hai.**

```
Input:
3
250000000 100000000
100000000 100000000
1 1000000000

Output:
3
1
1
```

Pehle program ko 2.5 seconds ka kaam chahiye, isliye wo machine ko 3 seconds rokta hai. Doosre ko theek 1 second chahiye. Teesre ko second ka bahut chhota hissa chahiye, aur wo bhi 1 ginta hai.

## Samasya samjho

Turant hal par mat koodo. Pehle statement dheere padho aur sawaal poochho; isse chhoti galti ka mauka kam hota hai.

> **Note:** Ye samasya lesson ka rule of thumb hai, bas code me. Judge machine 1 second me lagbhag 10^8 simple operations karti hai, to 10^10 operations wale program ko lagbhag 100 seconds chahiye. Yahan speed `s` di gayi hai, aur tum wahi division karte ho.

Statement ko tod kar dekho:

- **`c` operations, `s` per second.** Sahi time fraction c / s hai.
- **Poore seconds, upar ki taraf round.** 2.5 ban jaata hai 3, aur 2 rehta hai 2. Ise c / s ki ceiling kehte hain.
- **`t` programs.** Har line me ek jawab.

Hal pata nahi, par dhaancha pata hai:

```
seconds(c, s) -> smallest whole k with k * s >= c
```

### Input ke sawaal

- Kya `c`, `s` se chhota ho sakta hai? **Haan.** Tab jawab 1 hai, kyunki `c` kam se kam 1 hai.
- `c` kitna bada ho sakta hai? **10^18 tak.** Ye 32-bit `int` me nahi aata.
- `s` kitna bada ho sakta hai? **10^9 tak.** Ye `int` me aata hai, par bas kinare par.
- Kitne programs? **10^4 tak.**

### Output ke sawaal

- Sabse bada jawab kitna? **10^18**, jab c = 10^18 aur s = 1.
- Sabse chhota? **1.** Har program me kam se kam 1 operation hai.
- Kya jawab hamesha poora number hai? **Haan.** Hum upar round karte hain, fraction kabhi print nahi karte.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `c = 12, s = 4` → 12 / 4 = 3 theek → 3.

**Kyun ye example?** Kuch bhi nahi bachta. Jo formula hamesha 1 jodta hai wo yahan 4 print karta hai aur galat hai.

**Example 2:** `c = 13, s = 4` → 3 poore seconds me 12 operations, 1 bachta hai → 4.

**Kyun ye example?** Sirf 1 operation bacha, par use bhi apna second chahiye. Yahin seedha division fail hota hai.

**Example 3:** `c = 5, s = 100` → 0 poore seconds, 5 operations bache → 1.

**Kyun ye example?** `c`, `s` se chhota hai. Seedha division 0 deta hai, par program chalta to hai, isliye jawab 1 hai.

**Example 4:** `c = 999999999999999999, s = 1` → 999999999999999999.

**Kyun ye example?** Isme 18 nau hain. `double` is number ko theek-theek nahi rakh sakta, isliye jo bhi hal floating point se guzarta hai wo yahan toot-ta hai.

Observations:

- Integer division c / s **poore seconds** deta hai. Remainder c % s batata hai ki second ka koi hissa bacha ya nahi.
- Agar remainder 0 hai, jawab c / s hai. Warna c / s + 1.
- Har program ko sirf 2 ya 3 arithmetic operations chahiye. Ye har program O(1) hai.

### Brute force

Ghadi chalao: 0 operations se shuru karo, har second `s` jodo, aur `c` tak pahunchte hi ruk jao.

```
done = 0, seconds = 0
while done < c:
    done = done + s
    seconds = seconds + 1
print seconds
```

Ye sahi hai, par pehle iske kadam gino. Loop jawab ke har second ke liye ek baar chalta hai, yaani c / s baar tak. c = 10^18 aur s = 1 par ye 10^18 chakkar hain. 1 second me 10^8 operations ke hisaab se ye 10^10 seconds hain, 300 saal se bhi zyada. 10^4 programs ke saath aur bhi bura.

> **Note:** Idea chunne se pehle constraints padho. c ≤ 10^18 har us cheez ko rok deta hai jo `c` tak kadam-kadam chalti hai. Lesson ki table kehti hai: 10^18 ke paas values ke liye O(1) ya O(log n) chahiye. Yahan O(1) aasan hai.

### Optimal

Integer division aur remainder use karo:

```
full = c / s
if c % s > 0:
    full = full + 1
print full
```

Chhota roop hai `(c + s - 1) / s`. Ye kyun chalta hai? s − 1 jodne se `c` agle multiple of `s` ke paar tabhi jaata hai jab remainder ho. c = 12, s = 4 ke liye: (12 + 3) / 4 = 15 / 4 = 3. c = 13, s = 4 ke liye: (13 + 3) / 4 = 16 / 4 = 4. C++ aur Java me c + s − 1 zyada se zyada 10^18 + 10^9 hai, jo abhi bhi 64-bit type me aata hai, isliye yahan ye roop bhi safe hai.

Lalchane wala galat raasta hai bhasha se hi round karwana: C++ me `ceil((double)c / s)` ya Java me `Math.ceil((double) c / s)`. **Lekin ye galat jawab deta hai!** `double` lagbhag 15 se 16 digit rakhta hai. 2^53 se upar ka koi bhi poora number, jo lagbhag 9 · 10^15 hai, paas ke kisi number ki tarah store ho sakta hai. c = 999999999999999999 aur s = 1 par `double` me 10^18 baith jaata hai, aur program 1000000000000000000 print karta hai. `ceil` shuru hone se pehle hi division galat ho chuka hai.

> **Note:** Exact poore number wale jawab ke liye floating point kabhi mat lo. Integer division aur `%` har us value ke liye exact hain jo type me aati hai.

## Code likho

Agar examples aur pseudocode saaf hain, to ye hissa aasan hai. Pehle sanity checks:

- Kya `c` aur `s` **64-bit** me padhe gaye (C++ me `long long`, Java me `long`)? Java me `Integer.parseInt` 10^18 jaisi value par exception phenkta hai, aur program crash hota hai.
- Java me numbers `StreamTokenizer` se mat padho: wo unhe `double` me rakhta hai aur aakhri digit kho deta hai. Text ko `Long.parseLong` se parse karo.
- JavaScript me `BigInt` lo, kyunki 10^18, 2^53 se upar hai.
- Kya calculation me kahin bhi `double` **nahi** hai?
- Kya output ek string me banakar ek hi baar print hua? 10^4 lines ke saath C++ me `endl` dheema hai.

[[code-tabs]]

> **Note:** Code jawab ko poore seconds aur remainder me baantta hai. Isse neeche ke dry run me har kadam aasani se dikhta hai.

## Jaancho aur seekho

Chalo code ko teen programs par chalate hain aur poore seconds aur remainder dekhte hain.

[[visual:seconds-dry-run]]

4 per second par 10 operations: 2 poore seconds 8 karte hain aur 2 bachte hain, isliye jawab 3. 4 par 12: kuch nahi bachta, isliye 3 hi rehta hai. 100 par 5: 0 poore seconds aur 5 bache, isliye jawab 1.

**Time complexity (samay):** har program O(1), kul O(t), yaani zyada se zyada 10^4 chhote calculations. Ghadi wala loop har program O(c / s) tha, 10^18 kadam tak.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Jawab bahut bada ho sakta hai jabki kaam chhota rehta hai.** 10^18 seconds 3 operations ke baad print hota hai.
- **10^8 ka rule yahi division hai.** Agar koi hal 2 · 10^9 operations karta hai aur machine 1 second me 10^8 karti hai, to use 20 seconds chahiye. Isi se code likhne se pehle pata chalta hai ki hal TLE hoga.
- **Upar round karna ek pattern hai jo baar-baar milega.** n students ke liye kitni buses, n lines ke liye kitne pages, size k ke kitne blocks array ko dhakte hain: sab (n + k − 1) / k hain.

Humne kaise test kiya:

- Aise tests jahan `c`, `s` ka multiple hai, multiple se 1 zyada, aur 1 kam.
- Aise tests jahan `c`, `s` se chhota hai, to jawab 1.
- 10^18 ke paas `c` ki bahut values chhote `s` ke saath: ye `double` aur har `int` ko todti hain.

Aam galtiyan:

- Seedha division `c / s`, jo second ka hissa gira deta hai.
- `double` aur `ceil` se upar round karna.
- `c` ko `int` me padhna.

Is chapter ke related sawaal: `test-case-budget` (kai tests ke operations jodo aur 10^8 se milao) aur `many-small-tests` (jahan test cases ka sum speed tay karta hai).

Interview follow-ups:

- Agar machine ko shuru hone me fixed `w` seconds lagte? Tab jawab w plus wahi ceiling.
- Agar `c` 10^19 tak ho sakta? Tab ye signed 64-bit type me nahi aata, jiski sabse badi value lagbhag 9.2 · 10^18 hai. C++ me `unsigned long long` lo, jo lagbhag 1.8 · 10^19 tak jaata hai. Java me `BigInteger` lo, ya `Long.divideUnsigned` aur `Long.remainderUnsigned`.

**Revision card:** seconds = c / s, plus 1 agar c % s > 0; ya 64-bit me (c + s − 1) / s; 2^53 se upar `double` par kabhi `ceil` nahi.

**Kaam ko speed se divide karo, upar round karo, aur ek bhi line chalane se pehle time pata chal jaata hai.**
