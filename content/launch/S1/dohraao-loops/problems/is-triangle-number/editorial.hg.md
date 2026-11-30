## Samasya

**Lalrinmawii ke paas `n` santre hain (1 ≤ n ≤ 10^12). Wo row 1 me 1 santra rakhti hai, row 2 me 2, row 3 me 3, aur aise hi aage. Kya wo saare `n` santre use karke ek poori aakhri row par khatam kar sakti hai? Agar kisi `k` ke liye `n` = 1 + 2 + … + k hai, to `YES k` chhapo. Nahi to `NO` chhapo.**

```text
Input:  10
Output: YES 4
```

Ye problem do loop ideas milati hai. Pehla hai running total: 1 jodo, phir 2, phir 3. Doosra hai ek `while` loop jo ek condition par rukta hai, jab hume pehle se nahi pata ki kitne passes chahiye.

## Samasya samjho

**Input.** Ek poora number `n`, jo aapke liye pehle se ek 64-bit variable me padha hua hai.

- "Poora triangle" kya hai? Row `i` me bilkul `i` santre hain, aur koi row aadhi bhari nahi hai. Isliye total 1 + 2 + … + k hai. Ye totals 1, 3, 6, 10, 15, 21, … hain.
- Kya `n` 1 ho sakta hai? **Haan.** 1 santre ki ek row: `YES 1`.
- Aur 2? 1 kam hai aur 1 + 2 = 3 zyada hai. Isliye 2 par `NO` aata hai.
- Kitni rows ho sakti hain? 1 + 2 + … + k lagbhag k × k / 2 hai. `n` = 10^12 ke liye `k` lagbhag 1414213 banta hai, isliye loop zyada se zyada lagbhag 1.4 × 10^6 baar chalta hai. Ye fast hai.
- Kya total ko 64 bits chahiye? **Haan.** Ye lagbhag 10^12 tak jaata hai, 2^31 − 1 se bahut upar. `n` aur total dono `long long` (C, C++) ya `long` (Java) hone chahiye.

**Output.** `YES` aur `k`, beech me ek space, ya shabd `NO`. Dono shabd capital letters me hain.

> **Note:** Shuru karne se pehle hume nahi pata ki kitni rows chahiye. Yahi `while` loop ka clue hai, fixed `for` loop ka nahi: "jab tak total abhi `n` se neeche hai, rows jodte raho".

## Hal tak pahuncho

Triangle ek ek row karke banao. `k` rakho, rows ki ginti, aur `total`, ab tak use hue santre. Jab tak `total < n` hai, ek aur row jodo: `k = k + 1`, phir `total = total + k`.

Loop us pehle pal par rukta hai jab `total` `n` se neeche nahi rehta. Us pal sirf do cases hain:

- `total == n`: rows ne bilkul `n` santre use kiye. `YES k` chhapo.
- `total > n`: `k − 1` rows ke saath santre kam the, aur `k` rows ke saath zyada. `NO` chhapo.

**Udaharan 1:** `n = 10` → `YES 4`

Kyun ye example? Ye pehla sample hai. Totals 1, 3, 6, 10 hain. Loop tab rukta hai jab `total` 10 banta hai, jo `n` ke barabar hai, 4 rows ke baad.

**Udaharan 2:** `n = 20` → `NO`

Kyun ye example? Ye doosra sample hai. Totals 1, 3, 6, 10, 15, 21 jaate hain. 15 par abhi 5 santre bache hain, jo row 6 ke liye kaafi nahi. 21 par hume apne paas se 1 zyada chahiye. Total 20 ke upar se kood jaata hai, isliye jawab `NO` hai.

**Udaharan 3:** `n = 1` → `YES 1`

Kyun ye example? Ye sabse chhota input hai. Loop bilkul ek baar chalta hai. Galat start values, jaise `k = 1` ke saath `total = 0`, yahin galat jawab dete hain.

**Udaharan 4:** `n = 999999911791` → `YES 1414213`

Kyun ye example? Ye sabse bada allowed triangle number hai. Loop lagbhag 1.4 × 10^6 baar chalta hai aur total 2^31 − 1 se bahut upar hai, isliye 32-bit total yahan toot jaata hai.

| Pass | k | total | total < 20? |
|---|---|---|---|
| 1 | 1 | 1 | haan |
| 2 | 2 | 3 | haan |
| 3 | 3 | 6 | haan |
| 4 | 4 | 10 | haan |
| 5 | 5 | 15 | haan |
| 6 | 6 | 21 | nahi, ruko |

**Observations.**

- Jab loop rukta hai, `total` ya to `n` ke barabar hai ya `n` se bada. Ye kabhi chhota nahi hota.
- Jawab `k` wahi hai jo loop rukne ke pal `k` ki value hai. Koi `+ 1` ya `− 1` nahi chahiye.
- `n` = 10^12 ke liye loop lagbhag 1.4 × 10^6 passes karta hai, 10^12 nahi. Rows badhti hain, isliye total tezi se badhta hai.

### Brute force

`k = 1, 2, 3, …` try karo. Har `k` ke liye formula k × (k + 1) / 2 se sum naye sire se nikalo. Us pehle `k` par ruko jiska sum `n` se neeche nahi hai.

```text
READ n
k ← 1
WHILE k × (k + 1) / 2 < n:
    k ← k + 1
IF k × (k + 1) / 2 = n:
    PRINT "YES", k
ELSE:
    PRINT "NO"
```

Ye wahi jawab deta hai. Ye purane total me ek row jodne ki jagah har pass me sum phir se nikalta hai, aur ek formula use karta hai jise running total se hum chhod sakte hain.

### Optimal

```text
READ n                      (64-bit)
k ← 0
total ← 0                   (64-bit)
WHILE total < n:
    k ← k + 1
    total ← total + k
IF total = n:
    PRINT "YES", k
ELSE:
    PRINT "NO"
```

**Ek galat mod: `while (total <= n)`.** Ye bekhatar lagta hai, par jab `total` bilkul `n` tak pahunchta hai to loop chalta rehta hai aur ek row aur jod deta hai. Ab hamesha `total > n` hai, aur seedha `total == n` check har input par `NO` chhaapta hai. Kuch learners phir check ko `total − k == n` se "theek" karte hain. Check ab sahi hai, par chhapa hua `k` ek row zyada hai: `n = 10` par `YES 5` chhapta hai.

**Ek aur galat mod: `int` total.** Bade `n` ke liye total 2147483647 paar karke ghoom kar negative number ban jaata hai. Wo hamesha `n` se neeche rehta hai, isliye loop kabhi khatam nahi hota aur program ka time khatam ho jaata hai.

> **Note:** "Stop when" loop ke liye condition aise likho: "jab tak kaam poora nahi hua, chalte raho": yahan `total < n`. Tab rukne ke pal ki values hi jawab hain, aur aakhri pass ko undo nahi karna padta.

## Code likho

Submit karne se pehle ye check karo:

- Kya `n`, `k` aur `total` teeno 64-bit hain (`long long`, `long`)?
- Kya `k` aur `total` 0 se shuru hote hain?
- Kya condition `total < n` hai, `total <= n` nahi?
- Loop ke baad kya aap `total == n` compare karte ho?
- Kya output `YES 4` ek space ke saath hai, aur `NO` capitals me?
- Kya samples `YES 4` aur `NO` chhaapte hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:triangle-dry-run]]

| k | total | total < 10? |
|---|---|---|
| 1 | 1 | haan |
| 2 | 3 | haan |
| 3 | 6 | haan |
| 4 | 10 | nahi, ruko |

`total` 10 hai, `n` ke barabar, isliye program `YES 4` chhaapta hai.

**Time complexity (samay) kya hai?** O(√n). `k` rows ke baad total lagbhag k × k / 2 hai, isliye loop lagbhag √(2n) baar chalta hai: `n` = 10^12 ke liye zyada se zyada lagbhag 1.4 × 10^6 passes. Ye ek second se kaafi kam leta hai, Python me bhi. Brute force me passes utne hi hain, har ek me zyada kaam ke saath.

**Space complexity kya hai?** O(1): `n`, `k` aur `total`.

**Interesting observations.**

- Ye sums 1, 3, 6, 10, 15 triangle numbers kehlaate hain, kyunki santre ek triangle banate hain.
- Do triangle numbers ke beech `NO` ka lamba gap hai. Row `k` ke baad wale gap me `k` numbers hain, isliye zyada tar inputs `NO` chhaapte hain.

**Common mistakes.**

- `total <= n` use karna aur phir ek zyada `k` chhaapna.
- `total` ko `int` me rakhna, jisse bade `n` par loop kabhi nahi rukta.
- `k` ke bina `YES` chhaapna, ya galat case me `Yes`.
- `k = 1` aur `total = 0` se shuru karna, jo row 1 chhod deta hai.

> **Note:** "Stop when" loop ko sabse chhote input par check karo, aur aise input par jahan total `n` ke upar se kood jaaye. Yahan wo `n = 1` aur `n = 2` hain.

**Related problems.** `sum-first-n-while` `while` loop se 1 se `n` tak jodti hai. `add-until-limit` running total ko `break` se ek limit par rokti hai. `first-power-over-limit` bhi passes ginti hai jab tak value ek limit paar na kare.

**Interview follow-up.** Kya bina loop ke jawab de sakte ho? Haan: `n` triangle number tabhi hai jab 8n + 1 ek perfect square ho, aur tab k = (√(8n + 1) − 1) / 2. Ye O(1) hai, par ise exact integer square root chahiye, jo floating point ke saath galat hona aasaan hai.

**Jab tak `total < n` hai, total ek ek row badhao, use 64 bits me rakho, aur loop ke baad `YES k` tabhi chhapo jab `total == n` ho.**
