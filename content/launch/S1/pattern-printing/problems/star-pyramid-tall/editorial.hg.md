## Samasya

**Shubham Rishikesh ke ek ghat par diyon ke pyramid ka plan banata hai. `n` diya hai (1 ≤ n ≤ 100), `n` rows ka ek centred pyramid chhaapo. Row `i` me `n - i` spaces aur phir `2 * i - 1` stars hain. Aakhri star ke baad kuch nahi aata.**

```text
Input:
5

Output:
    *
   ***
  *****
 *******
*********
```

Pyramid me har row ke **2 hisse** hain: spaces, phir stars. Isliye row/column tarika 2 formulas deta hai, aur code me 2 inner loops aate hain, ek ke baad ek. Nayi skill ye hai ki spaces ko bhi utni hi savdhaani se gino jitna stars ko.

## Samasya samjho

**Input.** Ek line me ek poora number `n`. Starter ise pehle hi padh chuka hai.

- Kitni rows hain? Bilkul `n`.
- Row `i` me kitne stars hain? `2 * i - 1`. Yaani 1, 3, 5, aur aage.
- Unse pehle kitne spaces aate hain? `n - i`. Row 1 me `n - 1`, aur row `n` me 0.
- Kya stars ke beech spaces hain? **Nahi.** Row ke stars ek doosre se jude hain.
- Kya aakhri star ke baad kuch chhapta hai? **Nahi.** Line uske turant baad khatam hoti hai.
- Agar `n = 1` ho to? Tab output bina space ka ek `*` hai.

**Output.** `n` lines. Base, yaani aakhri line, `2 * n - 1` stars chaudi hai.

> **Note:** Stars se pehle ke spaces asli content hain. Wo stars ko right ki taraf dhakelte hain aur shape ko beech me laate hain. Judge unhe ignore nahi karta. Sirf line ke **ant** ke spaces ignore hote hain.

## Hal tak pahuncho

`n = 5` ka pyramid khaanon wale kaagaz par banao. Phir row dar row gino, pehle spaces aur phir stars.

| row i | spaces | stars | row ki chaudai |
|---|---|---|---|
| 1 | 4 | 1 | 5 |
| 2 | 3 | 3 | 6 |
| 3 | 2 | 5 | 7 |
| 4 | 1 | 7 | 8 |
| 5 | 0 | 9 | 9 |

Spaces har row me 1 ghatte hain aur 0 par khatam hote hain, isliye wo `n - i` hain. Stars 1 se shuru hote hain aur 2 se badhte hain, isliye wo `2 * i - 1` hain. Row 1 par jaancho: 5 - 1 = 4 spaces aur 2 × 1 - 1 = 1 star. Row 5 par jaancho: 0 spaces aur 9 stars. Dono milte hain.

**Udaharan 1:** `n = 5` → 4 spaces aur 1 star, ..., 0 spaces aur 9 stars

Kyun ye example? Ye pehla sample hai, aur yahi upar wala table hai. Har formula ko is par haath se jaancha ja sakta hai.

**Udaharan 2:** `n = 1` → `*`

Kyun ye example? Ye sabse chhota input hai. Yahan `n - i = 0` aur `2 * i - 1 = 1`. Jo program `n - i + 1` spaces chhaapta hai, wo star se pehle ek space rakh deta hai, aur ye galat hai.

**Udaharan 3:** `n = 2` → ` *` aur `***`

Kyun ye example? Ye itna chhota hai ki har galti dikh jaati hai. `2 * i` stars ke saath top `**` hai. Sirf `i` stars ke saath doosri row `**` hai, aur shape tedhi ho jaati hai.

**Udaharan 4:** `n = 100` → aakhri row me 199 stars

Kyun ye example? Ye sabse bada input hai. Row 1 me 99 spaces aur 1 star hai. Poora output lagbhag 15000 characters ka hai, jo phir bhi chhota hai.

**Observations.**

- Row `i` me spaces aur stars milakar (n - i) + (2 × i - 1) = n + i - 1 hain. Isliye har row upar wali row se 1 column aage right me khatam hoti hai.
- Har row ka beech wala star column `n` me baithta hai. Isiliye shape beech me dikhti hai.
- Saari rows ke stars milakar 1 + 3 + 5 + ... + (2 × n - 1) = n × n hain.

### Brute force

`n` rows aur `2 * n - 1` columns ka ek dabba socho. Beech wala column `n` hai. Har cell se poochho: "kya column `c` beech se `i` kadam se kam door hai?" Agar haan, to usme star hai. Agar nahi, to space. Row ke ant me right ke spaces kaat do.

```text
READ n
FOR i FROM 1 TO n:
    line <- ""
    FOR c FROM 1 TO 2 * n - 1:
        IF distance from c to n < i THEN add "*" ELSE add " "
    remove the spaces at the right end of line
    PRINT line
```

Ye sahi hai, aur dikhata hai ki shape beech me kyun hai. Par ye dabbe ka har cell jaanchta hai, isme doori ka idea chahiye, aur spaces kaatne ka step bhi.

### Optimal

2 formulas seedhe use karo. Ek inner loop spaces chhaapta hai, agla stars.

```text
READ n
FOR i FROM 1 TO n:
    spaces <- n - i
    stars <- 2 * i - 1
    FOR s FROM 1 TO spaces:
        PRINT " " with no line break
    FOR t FROM 1 TO stars:
        PRINT "*" with no line break
    PRINT a line break
```

**Ek galat mod: `2 * i` stars.** Stars har row me 2 se badhte hain, isliye `2 * i` sahi lagta hai. Par tab row 1 me 2 stars hote hain. Formula ko row 1 par jaancho aur galti turant dikh jaati hai. Odd ginti hi ek star ko beech me baithne deti hai.

**Ek aur galat mod: `n - i + 1` spaces.** Ye aksar ulte triangle ka formula copy karne se aata hai. Har row ko ek extra space milta hai. Poora pyramid 1 jagah right khisak jaata hai, aur base bhi space se shuru hota hai.

> **Note:** Formula ko hamesha pehli row **aur** aakhri row par jaancho. 1 se galat formula beech ki rows me aksar theek dikhta hai, par kisi ek sire par fail hota hai.

## Code likho

Submit karne se pehle ye jaancho:

- Kya space loop bilkul `n - i` baar chalta hai?
- Kya star loop bilkul `2 * i - 1` baar chalta hai?
- Kya spaces pehle aur stars unke baad aate hain?
- Kya aakhri star ke baad kuch nahi chhapta?
- Kya line break dono inner loops ke baad hai?
- `n = 5` ke liye kya aakhri row me 9 stars hain aur aage koi space nahi?

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 5`, par code ka dry run karte hain.

[[visual:star-pyramid-dry-run]]

| i | spaces | stars | chhapi line |
|---|---|---|---|
| 1 | 4 | 1 | 4 spaces, `*` |
| 2 | 3 | 3 | 3 spaces, `***` |
| 3 | 2 | 5 | 2 spaces, `*****` |
| 4 | 1 | 7 | 1 space, `*******` |
| 5 | 0 | 9 | `*********` |

Har kadam neeche, ek space 2 aur stars me badal jaata hai. Poora pattern bas itna hai.

**Time complexity (samay) kya hai?** Row `i`, n + i - 1 characters chhaapti hai. Saari rows milakar lagbhag 1.5 × n × n characters chhaapti hain, isliye kaam O(n^2) hai. `n = 100` ke liye ye lagbhag 15000 characters hain.

**Space complexity kya hai?** O(1). Loops har character turant chhaapte hain. Brute force `2 * n - 1` cells ki line banata hai, isliye wo O(n) leta hai.

**Dilchasp observations.**

- Spaces waise hi rakho aur stars ko `i` kar do, to right par jhuki aadhi shape milti hai. Ye 2 formulas ek doosre se alag hain.
- Rows ko `n` se neeche 1 tak chalao aur pyramid ulta ho jaata hai. Sirf outer loop badalta hai.
- Base row `2 * n - 1` stars ki ek line jaisi hai. Kisi bhi `n` ke liye ye ek achhi jaldi wali jaanch hai.

**Aam galtiyan.**

- `2 * i` stars, isliye top par 2 stars.
- `n - i + 1` spaces, isliye poori shape khisak jaati hai.
- Stars ko spaces se pehle chhaapna.
- Row ko "band" karne ke liye stars ke baad spaces chhaapna.
- Line break ko star loop ke andar rakhna.

> **Note:** Kuch learners row ko barabar dikhane ke liye stars ke baad bhi `n - i` spaces chhaapte hain. Ye judge line ke ant ke spaces ignore karta hai, par unse kuch nahi milta. Aakhri star ke turant baad ruk jao.

**Related problems.** `hash-staircase` me har row ka 1 hissa hai; yahan har row ke 2 hain. `hollow-rectangle-frame` har cell ke liye haan-ya-na sawaal poochhta hai, upar wale brute force ki tarah.

**Interview follow-up.** Aisa pyramid kaise chhaapoge jisme 2 stars ke beech ek space ho, taaki 3 row wali shape ka base `* * *` ho? Tab row `i` me `i` stars hain, 2 stars ke beech 1 space ke saath, aur aage ke spaces ab bhi `n - i` hain. Pehle kaagaz par `n = 3` ke liye banao, aur jaancho ki beech apni jagah par rehta hai.

**Pehle spaces, `n - i`, phir `2 * i - 1` stars, aur dono formulas ko pehli aur aakhri row par jaancho.**
