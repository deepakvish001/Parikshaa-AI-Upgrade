## Samasya

**Gowri ke map app me `T` fields hain (1 ≤ T ≤ 10^4). Har field `l` cells lamba aur `w` cells chauda hai (1 ≤ l, w ≤ 10^9). Har field ke liye cells ki ginti, `l × w`, apni alag line me chhapo.**

```text
Input:  3
        4 5
        12 7
        1 1
Output: 20
        84
        1
```

Ye chapter ki pehli problem hai, isliye ek case ke andar ka kaam bahut chhota hai: ek multiplication. Naya hissa input ka shape hai. Aap `T` ek baar padhte ho, aur phir "padho, solve karo, chhapo" bilkul `T` baar dohraate ho.

## Samasya samjho

**Input.** Line 1 me `T` hai. Uske baad `T` lines aati hain, har field ke liye ek, jisme 2 numbers `l` aur `w` hain. Starter khaali hai, isliye har read aap khud likhte ho, `T` bhi.

- Kya `T` 1 ho sakta hai? **Haan.** Tab ek field hai aur output ki ek line.
- Kya har field ka ek jawab hai? **Haan.** `T` fields se bilkul `T` output lines bante hain, usi order me.
- Kya jawab 2^31 − 1 ke paar ja sakta hai? **Haan.** `l = w = 10^9` par area 10^18 hai. 32-bit `int` sirf lagbhag 2.1 × 10^9 tak rakhta hai.
- Kya 10^18 64 bits me aata hai? **Haan.** `long long` lagbhag 9.2 × 10^18 tak jaata hai, to wahan `l * w` safe hai.

**Output.** `T` lines. Line `i` me field `i` ka area.

> **Note:** "Har case ka jawab apni line me" ka matlab hai har jawab ke baad `"\n"`. Saare jawab ek line me, spaces ke saath, ek alag output hai, aur judge Wrong Answer kehta hai.

## Hal tak pahuncho

Lesson ka skeleton poora kaam kar deta hai:

1. `T` padho.
2. `T` baar dohraao: `l` aur `w` padho, `l * w` nikaalo, use newline ke saath chhapo.

Fields ke beech yaad rakhne ko kuch nahi hai. Har field ek nayi, chhoti problem hai. Isliye field ka har variable (`l`, `w`, `area`) loop ke andar rehta hai.

**Udaharan 1:** `T = 3`, fields `4 5`, `12 7`, `1 1` → `20`, `84`, `1`

Kyun ye example? Ye pehla sample hai. Ye shape dikhata hai: `T` wali 1 line, phir input ki `T` lines aur output ki `T` lines. Jo program loop bhool jaata hai, wo sirf `20` chhaapta hai.

**Udaharan 2:** `T = 2`, fields `100000 30000` aur `1000000000 1000000000` → `3000000000` aur `1000000000000000000`

Kyun ye example? Ye doosra sample hai, aur dono jawab `int` ki limit paar karte hain. Doosra jawab sabse bada jawab hai jo bounds allow karte hain.

**Udaharan 3:** `T = 1`, field `46340 46340` → `2147395600`

Kyun ye example? Ye jawab 2^31 − 1 = 2147483647 se thoda neeche hai. `46341 46341` par jawab 2147488281 hai, thoda upar. Aisa test pair bilkul wo jagah dhoondhta hai jahan `int` toot-ta hai.

| T | Fields | Output lines |
|---|---|---|
| 3 | 4 5, 12 7, 1 1 | 20, 84, 1 |
| 2 | 100000 30000, 1000000000 1000000000 | 3000000000, 1000000000000000000 |
| 1 | 46340 46340 | 2147395600 |

**Observations.**

- Output lines ki ginti hamesha `T` hai. Submit karne se pehle samples par unhe gino.
- Ek case kabhi doosre case ke numbers use nahi karta.
- Ek case ka size fixed hai (2 numbers), to poora kaam sirf `T` ke saath badhta hai.

### Brute force

Ek dheema par imaandaar tareeka: `*` ke bina multiply karo. `l` ko double karte raho aur `w` ko aadha, aur jab bhi `w` odd ho, jawab me `l` jodo. Ye purana "doubling" method hai. Ek field ke liye lagbhag 30 rounds lagte hain, kyunki 10^9, 2^30 se neeche hai.

```text
READ T
REPEAT T TIMES:
    READ l, w
    area ← 0
    WHILE w > 0:
        IF w is odd THEN area ← area + l
        l ← l + l
        w ← w / 2  (whole number division)
    PRINT area
```

Ye sahi jawab deta hai, aur fast code ke liye achha check hai. Par jahan 1 multiplication kaafi hai, wahan ye 30 rounds ka kaam karta hai.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ l, w          (64-bit)
    PRINT l * w
```

**Ek galat mod: `T` padho, phir ek hi baar solve karo.** Kuch beginners `T` padhte hain, ek field padhte hain aur ek jawab chhaapte hain. Tab pehla sample `20` chhaap kar ruk jaata hai. Judge 3 lines chahta hai, to ye Wrong Answer hai, chahe pehli line sahi ho.

**Ek aur galat mod: `int l, w;` aur phir `long long area = l * w;`.** Ye safe lagta hai, kyunki `area` 64-bit hai. Par C aur C++ `l * w` ko `l` aur `w` ke type me nikaalte hain, jo `int` hai. Product pehle overflow hota hai, aur sirf toota hua value `area` me copy hota hai. `100000 30000` ke liye ye `-1294967296` chhaapta hai.

> **Note:** Inputs ko 64-bit banao (C aur C++ me `long long l, w;`, Java me `long`), ya ek ko cast karo: `(long long)l * w`. `=` ke left me 64-bit box rakhne se right ka `int` product theek nahi hota.

## Code likho

Submit karne se pehle ye check karo:

- Kya aap `T` pehle padhte ho, aur sirf ek baar?
- Kya aapka loop bilkul `T` baar chalta hai (`for (int tc = 1; tc <= t; tc++)` ya `while (t--)`)?
- Kya `l` aur `w` 64-bit hain, taaki `l * w` 64-bit product ho?
- Kya har jawab `"\n"` se khatam hota hai (`endl` nahi, jo bade loop me dheema hai)?
- C me, kya aap `%lld` se chhaapte ho?
- JavaScript me, kya aap `BigInt` use karte ho? `Number` sirf 2^53 tak exact hai, aur 10^18 usse bada hai.
- Kya 2 samples 3 lines aur 2 lines chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:field-cells-dry-run]]

| tc | l | w | area | Ab tak chhapa |
|---|---|---|---|---|
| 1 | 4 | 5 | 20 | 20 |
| 2 | 12 | 7 | 84 | 20, 84 |
| 3 | 1 | 1 | 1 | 20, 84, 1 |

Round 3 ke baad loop khatam hota hai, kyunki `tc` 4 hota, jo `T = 3` se zyada hai.

**Time complexity (samay) kya hai?** O(T): har field ke liye ek read aur ek multiplication. `T = 10^4` computer ke liye kuch bhi nahi. Brute force O(T × 30) hai, phir bhi fast, par 30 guna zyada kaam.

**Space complexity kya hai?** O(1). Hum purane fields kabhi nahi rakhte; har ek padha jaata hai, uska jawab diya jaata hai aur bhula diya jaata hai.

**Interesting observations.**

- Input me `2T + 1` numbers hain. Aapke program ko har ek ko, order me, padhna hai.
- Agar aap C++ me jawab `endl` se chhaapte ho, to output sahi hai par bada `T` hone par dheema ho sakta hai. Ye galat nahi, sirf dheema hai.

**Common mistakes.**

- Sirf pehla case handle karna.
- `l` aur `w` ke liye `int` lena, jisse product overflow hota hai.
- Saare jawab ek line me chhaapna.
- JavaScript me 10^18 ke paas ke product ke liye `Number` lena, jo aakhri digits kho deta hai.

> **Note:** Chhote numbers wala sample `int` product ke saath bhi paas ho sakta hai. Hamesha apna ek test `l = w = 10^9` ke saath banao, aur check karo ki `1000000000000000000` dikhe.

**Related problems.** `rectangle-area-perimeter` pichhle chapter se is problem ka ek-case wala version hai. `t-cases-even-or-odd` agli problem hai: wahi `T` shape, har case ke andar ek decision ke saath. `t-cases-sum-of-list` har case me ek list jodti hai.

**Interview follow-up.** Agar statement har line par `Field #i: area` maange to? Tab aapko case number chahiye. `for (int tc = 1; tc <= t; tc++)` wala form ye muft me deta hai; `while (t--)` nahi deta, kyunki `t` neeche ki taraf ginta hai.

**`T` ek baar padho, loop bilkul `T` baar chalao, `l` aur `w` 64 bits me rakho, aur har jawab apni line me chhapo.**
