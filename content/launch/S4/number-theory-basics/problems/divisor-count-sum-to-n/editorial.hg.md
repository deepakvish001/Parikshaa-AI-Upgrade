## Samasya

**1 se `n` tak har number `i` ke liye Madhav `i` ke saare divisors likhta hai. `q` sawaalon ke jawab do: har `n` (`10^12` tak) ke liye `d(1) + d(2) + ... + d(n)` print karo, yaani wo kul kitne divisors likhta hai.**

```
Input:
4
4
10
1
6

Output:
8
27
1
14
```

`n = 4` ke liye numbers 1, 2, 3, 4 ke 1, 2, 2 aur 3 divisors hain, to Madhav `1 + 2 + 2 + 3 = 8` likhta hai. `n = 10` ke liye wo 27 likhta hai, `n = 1` ke liye sirf 1, aur `n = 6` ke liye 14.

## Samasya samjho

Turant code par mat koodo. Pehle pakka kar lo ki `d(i)` kya hai aur kya joda ja raha hai.

`d(i)` hai **`i` ke divisors ki ginti**: 1 se `i` tak ke kitne whole numbers `i` ko bina remainder ke divide karte hain. Ye rahe pehle 10:

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| divisors | 1 | 1 2 | 1 3 | 1 2 4 | 1 5 | 1 2 3 6 | 1 7 | 1 2 4 8 | 1 3 9 | 1 2 5 10 |
| d(i) | 1 | 2 | 2 | 3 | 2 | 4 | 2 | 4 | 3 | 4 |

`n = 10` ka jawab aakhri row ka jod hai: `1 + 2 + 2 + 3 + 2 + 4 + 2 + 4 + 3 + 4 = 27`. To sawaal hai **is poori table ki kul entries**, column 1 se column `n` tak.

Ye pichhle chapters ke un problems jaisa dikhta hai jahan hum 1 number ke divisors ginte the. Par ye wahi task nahi hai. Wahan `10^12` size ka 1 number, square root tak divisors try karke, lagbhag `10^6` steps leta hai. Yahan humein `10^12` tak ke **har** number ka divisor count chahiye, jod kar. Har number ke liye purana kaam karna lagbhag `10^12 · 10^6` steps hoga. Humein table ko dekhne ka bilkul alag tareeka chahiye.

> **Note:** "Saare `i` par jod" wale problem ko code karne se pehle `n` ka size dekho. Agar `n` `10^6` ya `10^7` tak hai, to har `i` ka `d(i)` nikaalne wala sieve sahi tool hai. Agar `n` `10^12` tak hai, to tum har `i` ki 1 value store bhi nahi kar sakte, isliye jawab ek aise formula se aana chahiye jo zyaadatar `i` ko chhoota hi nahi.

Hal ka dhaancha, hal jaane se pehle:

```
read q -> for each n: about sqrt(n) cheap steps -> print 1 number per question
```

### Input ke sawaal

- Kitne sawaal? **1 se 10 tak.** Sawaal kam hain, par har `n` bahut bada hai.
- `n` kitna bada? **1 se `10^12` tak.** Ye 32-bit `int` me nahi aata, isliye ise `long long` (C++) ya `long` (Java) me padho.
- Kya ek hi `n` do baar aa sakta hai? **Haan.** Har baar uska jawab print karo.
- Kya `n` values sorted hain? **Nahi.** Har sawaal akela hai.

### Output ke sawaal

- Kitni lines? **Har sawaal ki 1, `q` lines.**
- Kya jawab 0 ho sakta hai? **Nahi.** `d(1) = 1`, isliye har jawab kam se kam 1 hai.
- Jawab kitna bada ho sakta hai? `n` ke aas paas ke number ke average lagbhag `ln n` divisors hote hain, to total `n · ln n` ke kareeb hai. `n = 10^12` ke liye exact jawab `27785452449086` hai, lagbhag `2.8 · 10^13`. **Iske liye 64 bits chahiye.** Jo partial sum hum use karenge, lagbhag `1.4 · 10^13`, wo bhi sabse bade `int`, `2,147,483,647`, se bahut aage hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch sawaal haath se hal karte hain.

**Example 1:** `n = 4` → `8`.

**Kyun ye example?** Ye itna chhota hai ki har divisor list ho jaata hai: 1; 1, 2; 1, 3; 1, 2, 4. Ye pehla `n` bhi hai jahan square root 2 hai, jo aage kaam aayega.

**Example 2:** `n = 10` → `27`.

**Kyun ye example?** Ye upar wali table hai. Itna bada hai ki columns ka pattern dikhne lagta hai, aur itna chhota ki har entry check ho jaaye.

**Example 3:** `n = 15`, `16`, `17` → `45`, `50`, `52`.

**Kyun ye example?** 16 ek perfect square hai. Jo tareeka `n` ke square root par tika hai, uska root theek yahin 3 se 4 par koodta hai. Kyunki `d(16) = 5` (1, 2, 4, 8, 16) aur `d(17) = 2`, jawab pehle 5 aur phir 2 se badhne chahiye. Agar koi formula squares par toot-ta hai, to ye example use pakad leta hai.

**Example 4:** `n = 1` → `1`.

**Kyun ye example?** Ye sabse chhota input hai. Sirf number 1, apne 1 divisor ke saath. Jo loop 2 se shuru hota hai, ya jo square root step 0 deta hai, wo yahan fail hota hai.

Chalo `i = 1` se shuru karte hain aur Example 2 haath se hal karte hain, jaise Madhav karega, row-dar-row:

- `i = 1`: divisor 1. Ab tak total 1.
- `i = 2`: divisors 1, 2. Total 3.
- `i = 3`: divisors 1, 3. Total 5.
- `i = 4`: divisors 1, 2, 4. Total 8. (Ye Example 1 ka jawab hai.)
- `i = 5`: 1, 5. Total 10.
- `i = 6`: 1, 2, 3, 6. Total 14.
- `i = 7`: 1, 7. Total 16.
- `i = 8`: 1, 2, 4, 8. Total 20.
- `i = 9`: 1, 3, 9. Total 23.
- `i = 10`: 1, 2, 5, 10. Total 27.

Ye chalta hai, par ye har `i` par jaata hai, aur har `i` ke liye divisors dhoondhta hai. Ab wahi table **number ke hisaab se nahi, divisor ke hisaab se** dekhte hain. Divisor 1 kin numbers ke saath likha gaya? Saare 10 ke saath. Divisor 2? 2, 4, 6, 8, 10 ke saath: 5 baar. Divisor 3? 3, 6, 9 ke saath: 3 baar. Chalo sab likhte hain:

| divisor k | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| kiske saath | 1..10 | 2 4 6 8 10 | 3 6 9 | 4 8 | 5 10 | 6 | 7 | 8 | 9 | 10 |
| kitni baar | 10 | 5 | 3 | 2 | 2 | 1 | 1 | 1 | 1 | 1 |

Neeche wali row ka jod `10 + 5 + 3 + 2 + 2 + 1 + 1 + 1 + 1 + 1 = 27` hai. Wahi jawab, ulti taraf se gina hua.

Observations:

- **Divisor `k` `n` tak ke `k` ke har multiple ke saath ek baar aata hai.** Multiples `k, 2k, 3k, ...` hain, aur aakhri wala zyada se zyada `n` hai, to wo `⌊n / k⌋` hain. Code me ye integer division `n / k` hai.
- **To jawab `n / 1 + n / 2 + ... + n / n` hai.** Ye wahi "har `d` ke liye uske multiples par chalo" wala idea hai jo divisor sieve banata hai, bas humein sirf ye chahiye ki multiples kitne hain, ye nahi ki kahan hain.
- **Har likha hua divisor ek pair hai.** Madhav ka `i` ke saath `k` likhna matlab kisi whole `m` ke liye `i = k · m`. To table ki har entry positive whole numbers ka ek pair `(k, m)` hai jisme `k · m ≤ n`. Jawab hai **aise pairs ki ginti**.
- **Quotients `n / k` bahut dohraate hain.** `n = 10` ke liye row `10, 5, 3, 2, 2, 1, 1, 1, 1, 1` me sirf 5 alag values hain. Bade `k` ka zyaadatar kaam baar baar 1 jodna hai.

**Pehle ek galat mod.** Chapter ne abhi ek sieve sikhaya jo `N` tak har `x` ka `d(x)` `O(N log N)` me nikaalta hai: har `k` ke liye uske multiples par chalo aur har ek me 1 jodo. To haath apne aap chal padta hai: `n` tak `d` ka sieve banao, phir jod do. `n = 10^6` ke liye ye badhiya chalta hai. **Par `n = 10^12` ke liye ye shuru bhi nahi ho sakta.** Sirf array ko `10^12` entries chahiye, `int` me lagbhag 4 terabytes, aur walk lagbhag `10^12 · 28` steps hogi. **Seekh: sieve us range ke har `x` ki value deta hai jo tum store kar sako. Jab range store karne ke liye bahut badi ho, to aisa tareeka dhoondho jo har `x` par gaye bina gine.**

**Doosra galat mod.** Koi jawab ko `n / 1 + ... + n / n` likhta hai aur sochta hai: "`n / 2` se upar har `k` ke liye `n / k` 1 hai, to main `n / 2` par ruk kar baaki ek saath jod doonga." Soch achhi hai, par ye sirf aadha kaam hatati hai: phir bhi `5 · 10^11` divisions. **Seekh: aasaan aadha chhodna kaafi nahi. Humein lagbhag `√n` terms ko chhod kar baaki sab chhodne hain.**

### Brute force

Seedha tareeka abhi mila formula use karta hai:

```
for each question n:
    total = 0
    for k = 1 .. n:
        total += n / k
    print total
```

Ye saaf taur par sahi hai: har `k` theek `n` tak ke apne multiples ki ginti jodta hai, aur har likha hua divisor ek baar gina jaata hai, us `k` dwara jo wo khud hai.

Ye kitna slow hai? Ye har sawaal par `n` divisions karta hai. `n = 10^12` aur 10 sawaalon ke saath ye `10^13` divisions hain. Ek tez computer ek second me lagbhag `10^9` simple steps karta hai, aur 64-bit division simple step se slow hota hai. To akele 1 sawaal ko kai minute chahiye, jabki C++ ki limit 1 second hai. Lagbhag `10^6` tak ke `n` ke liye ye achha checker hai, aur hamare tests ise aise hi use karte hain.

Barbaadi kahan hai? Doosri table ki neeche wali row phir dekho: `10, 5, 3, 2, 2, 1, 1, 1, 1, 1`. Badi values chhote `k` par hain, aur saare bade `k` chhoti dohraati values dete hain. Brute force un dohraati chhoti values me se har ek ke liye 1 division ka daam chukata hai.

### Optimal

Chalo pairs ko ek grid par points ki tarah sochte hain. Ek axis par `k` rakho aur doosre par `m`. Har pair jisme `k · m ≤ n`, curve `k · m = n` ke neeche ek point hai. `n = 10` ke liye ye raha grid; `#` us pair ko dikhata hai jisme `k · m ≤ 10`:

```
m = 10  #
m = 9   #
m = 8   #
m = 7   #
m = 6   #
m = 5   # #
m = 4   # #
m = 3   # # #
m = 2   # # # # #
m = 1   # # # # # # # # # #
        k=1 2 3 4 5 6 7 8 9 10
```

27 nishaan hain. Brute force inhe column-dar-column ginta hai: column `k` me `n / k` nishaan hain.

Ab asli baat. Maan lo `s` hai `n` ka **integer square root**: sabse bada whole number jiske liye `s · s ≤ n`. `n = 10` ke liye `s = 3`.

**Har pair jisme `k · m ≤ n`, usme `k` aur `m` me se kam se kam ek `s` se bada nahi hai.** Kyun? Agar dono `s` se bade hote, to dono kam se kam `s + 1` hote, to `k · m ≥ (s + 1) · (s + 1) > n`, kyunki `s` wo sabse bada number tha jiska square fit hota hai. Wo pair curve ke neeche nahi hota.

To har nishaan 2 patti me se kisi ek me hai:

- **Patti A:** columns `k = 1..s`. Column `k` me `n / k` nishaan hain, to patti A me `n / 1 + n / 2 + ... + n / s` nishaan hain. Is jod ko `half` kaho.
- **Patti B:** rows `m = 1..s`. Grid symmetric hai (`k` aur `m` badal do), to patti B me bhi `half` nishaan hain.

2 patti jodne se kuch nishaan do baar gine jaate hain: wo jo dono patti me hain, jinme `k ≤ s` **aur** `m ≤ s`. Ye kone wala `s` by `s` square hai. Isme har point ke liye `k · m ≤ s · s ≤ n`, to saare `s · s` nishaan hain. Inclusion aur exclusion se:

```
answer = half + half - s * s = 2 * half - s * s
where half = n/1 + n/2 + ... + n/s
```

Chalo Example 2, `n = 10`, `s = 3` par chalte hain:

- `half = 10 / 1 + 10 / 2 + 10 / 3 = 10 + 5 + 3 = 18`.
- `answer = 2 · 18 - 3 · 3 = 36 - 9 = 27`.

Match karta hai. Grid par: patti A columns 1 se 3 hai, `10 + 5 + 3 = 18` nishaan. Patti B rows 1 se 3 hai: row 1 me 10 nishaan, row 2 me 5 aur row 3 me 3, ye bhi 18. Kone ka square `k, m ≤ 3` me 9 nishaan hain, saare dono patti me.

Example 1, `n = 4`, `s = 2`: `half = 4 + 2 = 6`, `answer = 12 - 4 = 8`. Sahi.

Example 3 square par jump check karta hai. `n = 15`: `s = 3`, `half = 15 + 7 + 5 = 27`, `answer = 54 - 9 = 45`. `n = 16`: `s = 4`, `half = 16 + 8 + 5 + 4 = 33`, `answer = 66 - 16 = 50`. `n = 17`: `s = 4`, `half = 17 + 8 + 5 + 4 = 34`, `answer = 68 - 16 = 52`. Farak 5 aur 2 hain, theek `d(16)` aur `d(17)`. Jab `s` 1 se badhta hai, `half` me ek naya term aata hai aur ghataya gaya square bada hota hai, aur 2 badlaav ek doosre ko barabar kar dete hain.

Example 4, `n = 1`: `s = 1`, `half = 1`, `answer = 2 - 1 = 1`.

**`s` safely nikaalna.** Python me `math.isqrt(n)` kisi bhi whole number ka exact integer square root deta hai. C++ aur Java me `sqrt` floating point numbers par chalta hai, jo round hote hain. `10^12` tak ke `n` ke liye floating result paas hota hai, par agar `999999.99999...` round hokar `1000000` ki jagah `999999` ban jaaye to `s` 1 se galat hoga aur jawab bahut galat. Safe aadat ye hai ki floating root ko pehla andaaza maano aur phir whole-number checks se use theek karo:

```cpp
long long s = (long long)sqrtl((long double)n);
while (s > 0 && s * s > n) s--;
while ((s + 1) * (s + 1) <= n) s++;
```

2 loops ke baad `s * s ≤ n < (s + 1) * (s + 1)` pakka sach hai. Har loop zyada se zyada ek ya do baar chalta hai. `n ≤ 10^12` ke saath `(s + 1) * (s + 1)` lagbhag `10^12` hai, 64 bits ke bahut andar.

> **Note:** Integer square root wo jagah hai jahan floating point chupke se integer problem me ghus aata hai. Jab bhi whole-number bound ke liye `sqrt` likho, 2 fix-up loops jodo, ya Python ke `math.isqrt` jaisa exact function use karo. Ye 2 lines ka kharcha hai aur perfect squares ke paas ki galtiyon ki poori class hata deta hai.

**C++.**

```cpp
long long s = isqrt_ll(n);
long long half = 0;
for (long long k = 1; k <= s; k++) half += n / k;
long long ans = 2 * half - s * s;
```

Har variable `long long` hai: `n` `10^12` tak, `half` lagbhag `1.4 · 10^13` tak, aur `s * s` `10^12` tak. Loop `s ≤ 10^6` baar chalta hai.

**Java.**

```java
long s = isqrt(n);
long half = 0;
for (long k = 1; k <= s; k++) half += n / k;
long ans = 2 * half - s * s;
```

Wahi 4 lines `long` ke saath. Yahan Java `int` crash nahi karega; wo wrap hokar chupchaap galat number print karega, isliye type shuru se sahi hona chahiye.

**Ye sahi kyun hai?** Madhav ka likha har divisor ek pair `(k, m)` hai jisme `k · m ≤ n`, aur aisa har pair theek 1 likha hua divisor hai (number `k · m` ka divisor `k`). To jawab in pairs ki ginti hai. Har pair me `k ≤ s` ya `m ≤ s`, to wo patti A ya patti B me hai. Dono me wale pair theek wo `s · s` pairs hain jinme `k, m ≤ s`. Inclusion aur exclusion deta hai `|A| + |B| - |A and B| = 2 · half - s · s`.

**`O(√n)` ka ek aur raasta: barabar quotients ko group karo.** Jab `k` 1 se `n` tak jaata hai, values `n / k` sirf lagbhag `2√n` baar badalti hain. Kisi `k` ke liye, same quotient wala sabse bada `k'` hai `k' = n / (n / k)`. To hum poora block ek saath jod sakte hain:

```
k = 1
while k <= n:
    v = n / k
    last = n / v
    total += v * (last - k + 1)
    k = last + 1
```

`n = 10` ke liye blocks hain `k = 1` (value 10), `k = 2` (5), `k = 3` (3), `k = 4..5` (2, do baar) aur `k = 6..10` (1, paanch baar). `10 + 5 + 3 + 4 + 5 = 27`. Ye loop lagbhag `2√n` baar chalta hai, hyperbola loop ka dugna, isliye yahan hum hyperbola formula pasand karte hain. Par block trick jaanne laayak hai: ye `f(1) · (n / 1) + f(2) · (n / 2) + ...` jaise jod ke liye bhi chalti hai jahan 2 patti symmetric nahi hain, aur mushkil problems me aksar aati hai.

**Complexity boxes.** Brute force har sawaal par `O(n)` hai. Kya `O(log n)` ho sakta hai? Is chapter ke gyaan se nahi; is jod ka koi seedha closed form nahi. `O(√n)` har sawaal par lagbhag `10^6` hai, 10 sawaalon ke liye kul `10^7`, aur ye C++ aur Java me ek second se kaafi kam me chalta hai. Python me limits par ye lagbhag 1 second hai, isiliye yahan `q` zyada se zyada 10 hai.

## Code likho

Agar grid aur 2 patti saaf hain, to code chhota hai. Pehle sanity checks:

- Kya `n` 64-bit number ki tarah padha gaya?
- Kya `s` exact integer square root hai, `s * s ≤ n < (s + 1) * (s + 1)` ke saath?
- Kya loop `k = 1..s` chalta hai, `s` ko mila kar?
- Kya jawab `2 * half - s * s` hai, poore square ke saath, sirf `s` nahi?
- Kya `half`, `s * s` aur jawab sab 64-bit hain?
- Kya har jawab apni line par, sawaalon ke kram me print hota hai?

**Overflow kaisa dikhta hai.** `n = 10^12` ke liye `half` `14392726224543` hai. Agar `half` `int` hai, to wo badhte badhte kai baar wrap hota hai, aur `290815647` par khatam hota hai. Program phir `2 · 290815647 - 10^12 = -999418368706` print karta hai, divisors ki negative ginti. Na kuch crash hota hai, na koi warning. Bada `n` wala test hi ise dikhane ka ek tareeka hai, isiliye hamare hidden tests me `10^12` ke paas ke `n` hain, aur `n = 2 · 10^8` bhi, jahan akela final jawab `3853652258` bhi `int` me nahi aata.

**`s · s` ki jagah `s` wali galti kaisi dikhti hai.** Jawab `2 · half - s` sirf `s` diagonal pairs `(k, k)` ghatata hai. `n = 1, 2, 3` ke liye `s = 1`, jahan `s = s · s`, to galti kismat se sahi jawab deti hai. `n = 4` ke liye ye 8 ki jagah `12 - 2 = 10` print karti hai. `n = 10^12` ke liye ye `28785451449086` print karti hai, theek `s · s - s = 999999000000` zyada. Sirf `n < 4` wale chhote tests ise chhod denge, isliye hamare tests me akela `n = 4` bhi hai.

**Brute force se milaao.** Ek chhota script jo 1 se 2000 tak har `n` try kare aur `2 · half - s · s` ko `n / 1 + ... + n / n` se milaaye, upar ki dono galtiyan ek saath pakadta hai, aur square root me koi bhi off-by-one bhi. Overflow ke liye jaan boojh kar bada `n` chahiye.

**Python ki speed ke baare me.** `q = 10` aur `n = 10^12` ke saath Python hal `10^7` divisions karta hai. `half += n // k` wala seedha `for` loop typical machine par har sawaal lagbhag 0.15 second leta hai. Reference `sum(map(n.__floordiv__, range(1, s + 1)))` use karta hai, jo wahi divisions built-in functions ke andar karta hai aur lagbhag 1.5 guna tez hai. Dono sahi hain; tez wala limit ke neeche zyada jagah chhodta hai.

[[code-tabs]]

C++ aur Java code line-dar-line milte hain: `q` padho, aur har `n` ke liye fixed-up square root se `s` nikaalo, `k = 1..s` ke liye `n / k` jodo, aur `2 · half - s · s` print karo. C version wahi program hai `scanf` aur `printf` ke saath. JavaScript numbers ko 64-bit floats me rakhta hai, jo lagbhag `9 · 10^15` tak har whole number exact rakhte hain. Hamare jawab `3 · 10^13` se neeche rehte hain, to plain numbers safe hain, aur `Math.floor(n / k)` exact quotient deta hai kyunki asli quotient agle whole number se kabhi `1 / k` se zyada paas nahi hota.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Har sawaal ke liye hum integer square root `s`, pehli patti ka jod `half`, aur jawab dekhte hain.

[[visual:divisor-total-dry-run]]

4 sawaal dete hain `s = 2, 3, 1, 2`, `half = 6, 18, 1, 9`, aur jawab `12 - 4 = 8`, `36 - 9 = 27`, `2 - 1 = 1` aur `18 - 4 = 14`.

**Time complexity:** loop ke liye har sawaal par `O(√n)`, plus square root ke liye `O(1)`, to kul `O(q · √n)`. `q = 10` aur `n = 10^12` ke liye ye `10^7` divisions hain, brute force ke `10^13` ke muqaable.

**Space complexity:** `O(1)`. Hum kabhi har number ki value store nahi karte; poori baat yahi hai.

Dilchasp observations:

- **Number ke bajaay divisor se ginna mushkil jod ko aasaan bana deta hai.** `d(i)` be-tarteeb hai, par "`k` ke kitne multiples" bas `n / k` hai.
- **`i` ka divisor ek pair `(k, m)` hai jisme `k · m = i`.** Curve ke neeche aise pairs ginna ek tasveer hai jo tum kai divisor problems me phir use karoge.
- **Square root har pair ko baant deta hai.** `k` aur `m` me se ek hamesha zyada se zyada `√n` hota hai. Isi baat se trial division ko sirf `√n` tak divisors test karne padte hain.
- **Inclusion aur exclusion double counting theek karta hai.** 2 patti ek square me overlap karti hain, aur square me `s · s` points hain, `s` nahi.
- **Jawab `n · ln n` ki tarah badhta hai.** To `10^12` tak ke saare numbers ka sawaal `10^13` ke paas jawab deta hai, aur type ko uske saath chalna padta hai.

Humne kaise test kiya:

- Brute force, `n / 1 + ... + n / n`, ne `10^6` tak ke `n` wala har test check kiya.
- `n = 1, 2, 3` sabse chhote roots check karte hain; `n = 4` `s` ghataane ko todta hai.
- Perfect squares ke theek neeche, upar aur un par ke `n`, jaise 8, 9, 10, 24, 25, 26 aur `999998000001 = 999999^2`, square root aur uska fix-up check karte hain.
- `10^12` ke paas ke `n` aur `n = 2 · 10^8` aur `3 · 10^8` `int` sum pakadte hain.
- `10^12` ke paas ke `n` wale 10 sawaal har `k` wale loop ko pakadte hain.

Aam galtiyan:

- `k` ko `n` tak chalana.
- `s` ghatana ya overlap ko bilkul bhool jaana.
- `half` ko 32-bit `int` me rakhna.
- `s * s ≤ n < (s + 1) * (s + 1)` check kiye bina floating `sqrt` use karna.
- Loop ko `k ≤ s` ki jagah `k < s` par rokna, jo column `k = s` gira deta hai.

Is chapter ke related problems: `divisor-count-and-sum` (wo sieve jo `10^6` tak har `x` ka `d(x)` deta hai, jab `n` store karne laayak chhota ho tab sahi tool), `prime-count-queries` (prefix counts wala sieve), aur `odd-divisor-numbers-in-range` (phir se exact integer square root, `10^18` tak ke `n` ke liye).

Interview follow-ups:

- **Agar `σ(1) + σ(2) + ... + σ(n)`, saare divisors ka jod, chahiye ho to?** Har divisor `k` `n / k` baar likha jaata hai, to jawab `1 · (n / 1) + 2 · (n / 2) + ... + n · (n / n)` hai. 2 patti ab symmetric nahi hain, to block trick use karo: jis block me `n / k = v`, usme `v` guna block ke `k` values ka jod jodo, jo ek simple arithmetic series hai. Ye `n^2` ki tarah badhta hai, to `n = 10^12` ke liye 128-bit numbers ya modulus chahiye.
- **Agar `q` `10^5` hota to?** `10^5 · 10^6 = 10^11` steps bahut zyada hain. Tumhe kai `n` ke jawab ek saath chahiye honge, jaise sawaal sort karke, ya har sawaal par `O(√n)` se tez tareeka.
- **Agar `k · m ≤ n` aur `k < m` wale pairs ki ginti chahiye to?** Wo `(answer - s) / 2` hai: `k = m` wale `s` pairs hatao, phir har bacha pair dono kram me aata hai.
- **Agar sawaal `a · b · c ≤ n` wale `(a, b, c)` ki ginti ho to?** `a` fix karo aur isi tareeke se `b · c ≤ n / a` wale pairs gino. Block trick ke saath `a` par jodne se lagbhag `O(n^(2/3))` milta hai.

**Revision card:** jawab = `k · m ≤ n` wale pairs ki ginti = `n / 1 + ... + n / n`; `s = isqrt(n)`; `half = n / 1 + ... + n / s`; jawab = `2 · half - s · s`; har sawaal `O(√n)`; 64-bit; square root ko 2 loops se theek karo.

**Jab `n` tak ke saare numbers ka jod chalne ke liye bahut lamba ho, to wahi cheezein doosri taraf se gino: yahan number ke bajaay divisor se, aur phir har pair ki chhoti side se.**
