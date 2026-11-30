## Samasya

**2 din ke numbers `d1` aur `d2` padho, har ek 1 se 365 tak. `d1` se `d2` tak chhutti ke din gino, dono sire shaamil. Agar `d2 < d1`, to chhutti New Year paar karti hai: `d1` se 365 tak gino, phir 1 se `d2` tak.**

```text
Input:  10 14
Output: 5
```

Ye ek subtraction jaisa dikhta hai, aur yahi jaal hai. 14 - 10 = 4 hai, lekin student 5 din bahar hai: 10, 11, 12, 13 aur 14. Chapter ise fence-post idea kehta hai. 4 metre lambi baadh me har metre par ek khamba ho, to 5 khambe hote hain. Is sawaal me tum dino ko loop se ginte ho, aur loop ko ek formula se check karte ho.

## Samasya samjho

**Input.** Ek line par 2 poore numbers. Starter ne unhe pehle se `d1` aur `d2` me padh liya hai.

- Kya `d1` aur `d2` ek hi din ho sakte hain? **Haan.** Tab chhutti wahi 1 din hai. Jawab 1 hai, 0 nahi.
- Kya `d2`, `d1` se chhota ho sakta hai? **Haan.** Tab chhutti New Year paar karti hai, jaise `360 3`.
- Kya din 365 asli din hai? **Haan.** Ye 31 December hai, aur New Year paar karne wali har chhutti ka hissa hai.
- Kya din 0 ya din 366 hota hai? **Nahi.** Din 365 ke baad agle saal ka din 1 aata hai.

**Output.** 1 poora number: dino ki ginti, dono sire shaamil.

**Process.** Agar wrap nahi hai, to `d1` se `d2` tak chalo aur har din gino. Agar wrap hai, to `d1` se 365 tak chalo, phir 1 se `d2` tak, aur dono raaston ke har din ko gino.

> **Note:** "Dono sire shaamil" sabse zaroori baat hai. Jab bhi ye padho, khud se poochho: kya mera loop sach me pehli value par jaata hai, aur kya sach me aakhri value par jaata hai?

## Hal tak pahuncho

Chalo pehle Pema ma'am ka register haath se bharte hain.

**Udaharan 1:** `10 14` → `5`

Kyun ye example? Ye pehla sample hai. Din 10, 11, 12, 13 aur 14 hain. Subtraction 4 deta hai, to ye turant dikhata hai ki sirf subtraction 1 kam padta hai.

**Udaharan 2:** `360 3` → `9`

Kyun ye example? Ye New Year wala case hai. Din 360, 361, 362, 363, 364 aur 365 milkar 6 din hain. Din 1, 2 aur 3 milkar 3 din hain. Kul 9 din. Din 365 pehle hisse me hona chahiye, warna jawab 8 aata hai.

**Udaharan 3:** `100 100` → `1`

Kyun ye example? Ye sabse chhoti chhutti hai. Loop ko bilkul 1 round chalna chahiye. `d < d2` wala loop yahan 0 round chalta hai aur 0 chhapta hai, jo saaf galat hai: student ne wo din sach me miss kiya.

**Udaharan 4:** `2 1` → `365`

Kyun ye example? Ye sabse lamba wrap hai. Din 2 se din 365 tak 364 din hain, phir din 1 aur 1 din hai. Student saal ke har din bahar hai: saare 365 din.

**Observations.**

- `a` se `b` tak, dono shaamil, `b - a + 1` values hoti hain. Yahan wo `d2 - d1 + 1` hai.
- Wrap me pehle hisse me `365 - d1 + 1` din hain aur doosre hisse me `d2` din.
- Isliye wrap ka jawab `366 - d1 + d2` hai. `360 3` ke liye ye 366 - 360 + 3 = 9 hai.
- Off-by-one galtiyan sabse chhote cases par dikhti hain: ek hi din, lagatar 2 din, aur `365 1` jaisa 2 din ka wrap.

### Brute force

Ek bilkul seedha tareeka hai saal ke saare 365 din dekhna aur har ek ke baare me poochhna: kya ye din chhutti ke andar hai?

```text
READ d1, d2
count ← 0
FOR day FROM 1 TO 365:
    IF d2 >= d1: inside ← (d1 <= day AND day <= d2)
    ELSE:        inside ← (day >= d1 OR day <= d2)
    IF inside: count ← count + 1
PRINT count
```

Ye hamesha 365 checks karta hai, 1 din ki chhutti ke liye bhi. Ye sahi hai, aur ek achhi second opinion hai, kyunki ye is baat par tika nahi hai ki loop kahan shuru ya khatam hota hai.

### Optimal

Sirf chhutti ke dino par chalo. Loop ka har round ek din hai, isliye rounds ki ginti hi jawab hai.

```text
READ d1, d2
count ← 0
IF d2 >= d1:
    FOR d FROM d1 TO d2 (both included): count ← count + 1
ELSE:
    FOR d FROM d1 TO 365 (both included): count ← count + 1
    FOR d FROM 1 TO d2 (both included):   count ← count + 1
PRINT count
```

**Ek galat mod: `d < d2`.** Is course ke kai loops `<` use karte hain, isliye haath aadat se wahi likh deta hai. Lekin `for (d = d1; d < d2; d++)` `d2` se pehle ruk jaata hai. `10 14` ke liye ye 10, 11, 12 aur 13 par jaata hai, aur 4 chhapta hai.

**Ek aur galat mod: wrap formula `365 - d1 + d2`.** Ye sahi dikhta hai, lekin `d1` se 365 tak ke dino ko `365 - d1` ginta hai. Ye phir wahi fence-post galti hai. `360 3` ke liye ye 365 - 360 + 3 = 8 deta hai. Python me `range(d1, 365)` bhi yahi galti karta hai, kyunki `range` apne doosre number se pehle ruk jaata hai.

> **Note:** Sabse chhote case ka trace dono galat modon ko pakad leta hai. Pehle hisse ke liye `100 100` aur wrap ke liye `365 1` try karo. Agar koi bhi tumhari ungliyon se alag ginti de, to loop ki limit galat hai.

## Code likho

Submit karne se pehle ye check karo:

- Kya bina wrap wali condition `d <= d2` hai, `=` ke saath?
- Kya pehla wrap loop 365 tak jaata hai (Python me `range(d1, 366)`)?
- Kya doosra wrap loop 1 se shuru hota hai, 0 se nahi?
- Kya `if` test `d2 >= d1` hai, taaki ek hi din simple case me jaaye?
- Kya tum count ek hi baar chhapte ho, loops ke baad?

[[code-tabs]]

Code wrap case ke liye 2 loops use karta hai. Tum ek `while` loop bhi le sakte ho jo `d1` se chale aur 365 se wapas 1 par kood jaaye. 2 loops ko trace karna aasaan hai, aur har ek ki pehli aur aakhri value saaf hai.

## Jaancho aur seekho

Chalo pehle sample `10 14` par code ka dry run karte hain.

[[visual:day-span-dry-run]]

| Round | d | count baad me |
|---|---|---|
| 1 | 10 | 1 |
| 2 | 11 | 2 |
| 3 | 12 | 3 |
| 4 | 13 | 4 |
| 5 | 14 | 5 |

Round 5 ke baad `d` 15 ban jaata hai, aur `15 <= 14` false hai. Loop khatam hota hai aur 5 chhapta hai. Formula `14 - 10 + 1` bhi 5 deta hai, to loop aur formula dono maante hain.

**Time complexity (samay) kya hai?** O(span): loops chhutti ke har din ke liye ek baar chalte hain, zyada se zyada 365 round. Brute hamesha 365 checks karta hai. Dono bahut chhote hain.

**Space complexity kya hai?** O(1): sirf kuch poore numbers.

**Dilchasp observations.**

- Bina wrap wale loop ke baad `d` ki value `d2 + 1` hoti hai. Loop us pehli value par rukta hai jo condition tod de.
- `for (d = a; d <= b; d++)` ke rounds hamesha `b - a + 1` hote hain. Ye niyam ek baar seekh lo aur har counting loop ko check karne me lagao.
- Wrap case 2 aam ranges ko jod kar bana hai. Mushkil range ko aasaan ranges me todna ek aadat hai jo kai sawaalon me kaam aati hai.

**Aam galtiyan.**

- `d2 - d1` chhapna, jo 1 kam hai.
- Loop me `d < d2` likhna, jo wahi galti loop ke roop me hai.
- Pehle wrap loop ko 364 par rokna, ya `365 - d1 + d2` likhna.
- Doosre wrap loop ko 0 se shuru karna, jo ek aisa din jod deta hai jo hai hi nahi.
- `if` me `d2 > d1` likhna, jisse ek hi din wrap case me chala jaata hai aur 366 chhapta hai.

> **Note:** Kisi formula par bharosa karne se pehle use sabse chhote aur sabse bade input par chalao. `1 1` ko 1 dena chahiye, aur `2 1` ko 365.

**Related problems.** `running-minimum-print` me loop ke har round ke baad ek value sahi rakhni hoti hai, aur use row by row trace karna hota hai. `fix-the-average-loop` tumhe ek aisa loop deta hai jo 1 round kam chalta hai, aur use dhoondhne ko kehta hai.

**Interview follow-up.** Leap year me, jahan saal me 366 din hote hain, kya badlega? Sirf wrap loop aur formula me number 365. Ek achha follow-up sawaal hai: tumhare code me saal ki lambai aur kahan chhupi hai? Use ek baar variable ki tarah naam do, jaise `yearDays`, aur badlaav ek hi jagah hoga.

**Dono sire shaamil range ko aakhri minus pehla plus 1 se gino, aur loop par bharosa karne se pehle use sabse chhote case par check karo.**
