## Samasya

**Tumhe `n` score changes milte hain (1 ≤ n ≤ 100000), har ek −1000000000 se 1000000000 tak ka poora number. Ek line me 3 counts chhapo: kitne changes positive hain, kitne negative, aur kitne zero, isi order me.**

```text
Input:  7
        10 -5 0 20 15 0 -10
Output: 3 2 2
```

Ye ek counting problem hai. Ek `for` loop har number ko ek baar dekhta hai. Loop ke andar ek `if-else` ladder decide karta hai ki 3 me se kis dibbe me ek aur jude. Loop aasaan hai. Jaal ladder me aur output ke order me hain.

## Samasya samjho

**Input.** Pehli line me `n` hai. Starter ne ise pehle hi padh liya hai. Doosri line me `n` changes hain. Unhe tum khud padhte ho, loop ke har round me ek.

- Kya koi change 0 ho sakta hai? **Haan.** Pass karne par 0 points milte hain. Zero na positive hai na negative, isliye uska apna count hai.
- Kya saare changes ek hi tarah ke ho sakte hain? **Haan.** Tab 2 counts 0 honge, aur tum unhe phir bhi chhapte ho, jaise `0 3 1` ya `5 0 0`.
- Kya numbers bahut bade ho sakte hain? Size me 1000000000 tak. Ye `int` me aa jaata hai. Hum inhe jodte nahi, isliye koi total overflow nahi ho sakta.
- Counts zyada se zyada 100000 hain, isliye unke liye bhi `int` theek hai.

**Output.** Ek line me 3 poore numbers aur single spaces: positive count, negative count, zero count. 3 counts ka jod hamesha `n` hota hai.

**Process.** 3 counters 0 se shuru karo. Har change par bilkul ek counter me 1 jodo. Unhe chhapo.

> **Note:** Order fixed hai: positive, phir negative, phir zero. Output `2 3 2` aur output `3 2 2` alag jawab hain. Print line likhne se pehle output format padho.

## Hal tak pahuncho

Chalo kuch lists haath se ginte hain.

**Udaharan 1:** `10 -5 0 20 15 0 -10` → `3 2 2`

Kyun ye example? Ye pehla sample hai aur isme 3 tarah ke numbers hain. Positive wale 10, 20 aur 15 hain: yaani 3. Negative wale −5 aur −10 hain: yaani 2. Zero 2 pass hain. Saath hi positive count aur negative count alag hain, isliye galat order me chhapna turant pakda jaata hai.

**Udaharan 2:** `-3 -8 0 -1` → `0 3 1`

Kyun ye example? Ye doosra sample hai. Koi change positive nahi hai, isliye pehla count 0 hai. Wo 0 tumhe phir bhi chhapna hai. Jo program sirf zero se alag counts chhapta hai wo `3 1` chhapega, jo galat hai.

**Udaharan 3:** `0 0 0 4 -2` → `1 1 3`

Kyun ye example? Yahan bahut saare zero hain. Jo ladder `x >= 0` se shuru hota hai wo har 0 ko positive dibbe me daal deta hai. Wo `4 1 0` chhapega. Sahi ladder pehle `x > 0` poochta hai, isliye 0 neeche apne dibbe tak pahunchta hai.

**Udaharan 4:** `1 -1 0 1` → `2 1 1`

Kyun ye example? Ye har tarah ke sabse chhote numbers hain. 1 aur −1 bilkul 0 ke paas baithe hain. Koi bhi test jo ek se chook jaye, jaise positive ke liye `x > 1`, inhe galat karega.

Yahan Udaharan 1 ka trace hai. Har row loop ka ek round hai.

| i | x | pos | neg | zero |
|---|---|---|---|---|
| 1 | 10 | 1 | 0 | 0 |
| 2 | -5 | 1 | 1 | 0 |
| 3 | 0 | 1 | 1 | 1 |
| 4 | 20 | 2 | 1 | 1 |
| 5 | 15 | 3 | 1 | 1 |
| 6 | 0 | 3 | 1 | 2 |
| 7 | -10 | 3 | 2 | 2 |

**Observations.**

- Har number bilkul ek dibbe me girta hai. Isliye loop ke baad `pos + neg + zero` barabar `n` hota hai. Ye tumhare code ka muft check hai.
- 3 tests `x > 0`, `x < 0` aur "baaki sab" saare poore numbers ko cover karte hain, bina gap aur bina overlap. "else" sirf 0 ko pakadta hai.
- Numbers ko store karne ki zaroorat nahi. Har ek padha jaata hai, dibbe me daala jaata hai aur bhula diya jaata hai.

### Brute force

Ek dheema par bilkul seedha tareeka: saare changes ko text ki tarah rakho. Jo text `-` se shuru ho wo negative hai. Text `0` zero hai. Baaki sab positive hai. Aise 3 lists banao aur unki lambai chhapo.

```text
READ n and the n changes as text
negative ← changes that start with "-"
zeros    ← changes equal to "0"
positive ← the other changes
PRINT size of positive, size of negative, size of zeros
```

Ye kabhi numbers compare nahi karta, isliye ye ladder ka achha alag check hai. Par ye sab kuch store karta hai, aur `positive` banate waqt har change ko baaki lists se milata hai, isliye bada `n` hone par dheema ho jaata hai.

### Optimal

```text
READ n
pos ← 0, neg ← 0, zero ← 0
FOR i FROM 1 TO n:
    READ x
    IF x > 0 THEN pos ← pos + 1
    ELSE IF x < 0 THEN neg ← neg + 1
    ELSE zero ← zero + 1
PRINT pos, neg, zero
```

Loop bilkul `n` rounds chalta hai, kyunki `i` 1, 2, …, `n` jaata hai. Har round ek change padhta hai.

**Ek galat mod: positive ke liye `x >= 0`.** Numbers ko "0 aur upar" aur "0 se neeche" me baantna natural lagta hai. Par tab zero wala `else` kabhi nahi pahunchta. `0 0 0 4 -2` par program `4 1 0` chhapta hai. Ilaaj hai strict `x > 0`.

**Ek aur galat mod: jis order me gina, usi me chhapna.** Kuch log ladder me zero ka test pehle likhte hain, phir `zero` bhi pehle chhap dete hain. Ladder ka order matter nahi karta, par print ka order karta hai. Hamesha positive, negative, zero chhapo.

> **Note:** Loop ke andar padhna is chapter ki khaas aadat hai. Starter sirf `n` padhta hai. Tumhare `for` loop ka har round ek aur number padhta hai. Agar tum loop ke bahar padhoge, to sirf pehla change milega.

## Code likho

Submit karne se pehle ye check karo:

- Kya 3 counters loop se pehle 0 se shuru hote hain?
- Kya loop bilkul `n` rounds chalta hai (`i = 1; i <= n`)?
- Kya har round ke andar ek change padha jaata hai?
- Kya pehla test strict hai, `x > 0`?
- Kya zero wala case apne counter me jaata hai?
- Kya print order positive, negative, zero hai, single spaces ke saath?
- Kya tumhare apne tests par `pos + neg + zero` barabar `n` aata hai?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:sign-groups-dry-run]]

| Step | i | x | pos | neg | zero |
|---|---|---|---|---|---|
| start | – | – | 0 | 0 | 0 |
| round 1 | 1 | 10 | 1 | 0 | 0 |
| round 3 | 3 | 0 | 1 | 1 | 1 |
| end | – | – | 3 | 2 | 2 |

7th round ke baad counts 3, 2 aur 2 hain, aur `3 2 2` chhapa jaata hai.

**Time complexity (samay) kya hai?** O(n): har change ka ek round, aur har round me zyada se zyada 2 comparisons. `n = 100000` ke liye ye bahut tez hai.

**Space complexity kya hai?** O(1): 3 counters aur abhi ka number. Brute force ko har change rakhne ke liye O(n) chahiye.

**Dilchasp observations.**

- Number ka sign wo pehla decision hai jo tumne seekha tha. Yahan wo `n` baar chalta hai. Bahut saare loop problems bas ek purana decision hote hain jo loop ke andar rakh diya gaya.
- Agar tumhe 2 counts aur `n` pata hain, to teesra bhi pata hai: `zero = n − pos − neg`. Kuch log isse ek counter bacha lete hain. Ye chalta hai, par 3 counters check karna aasaan hai.

**Aam galtiyan.**

- `x >= 0` use karna, jisse zero positive ban jaate hain.
- Counts ko alag order me chhapna.
- Loop ke bahar sirf ek number padhna.
- Loop 0 se shuru karke `<=` ke saath `n` tak le jaana, jo ek number zyada padhta hai.
- Jo count 0 hai use chhod dena.

> **Note:** Sirf zero wali list test karo, jaise `0 0 0`. Jawab `0 0 3` hai. Ye `>= 0` wali galti turant pakad leta hai.

**Related problems.** `smallest-and-largest-of-n` bhi loop me `n` numbers padhta hai aur kuch values update karta rehta hai. `power-mod-loop` loop se ek decision ki jagah ek multiplication dohraata hai.

**Interview follow-up.** Sirf positive changes ka sum bhi kaise chhapoge? Ek 4th variable banao, aur `x > 0` wali branch ke andar usme `x` jodo. Wo sum 100000 × 1000000000 = 10^14 tak ja sakta hai, isliye use 64-bit `long long` chahiye, bhale hi har change `int` me aata ho.

**Har round me ek number padho, pehle `x > 0` test karo taaki 0 ko apna dibba mile, aur counts poochhe gaye order me chhapo: positive, negative, zero.**
