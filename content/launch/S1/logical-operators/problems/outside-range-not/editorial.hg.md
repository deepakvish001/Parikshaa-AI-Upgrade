## Samasya

**Position `x` par ek truck aur `lo` se `hi` tak camera ka stretch (sab −10^9 se 10^9 tak, `lo <= hi`). Agar `!(lo <= x && x <= hi)` true hai, yaani truck stretch se bahar hai, to `YES` chhapo. Warna `NO` chhapo.**

```text
Input:  750 -400 600
Output: YES
```

Ye problem `!` ke baare me hai, yaani NOT operator. Aasaan sawaal hai "kya truck andar hai?". Humein jo sawaal answer karna hai wo iska ulta hai. Isliye hum aasaan test likhte hain aur use palat dete hain. Raaste me hum De Morgan ke niyam se milte hain, jo batata hai ki `!` ko brackets ke andar dhakelne par kya hota hai.

## Samasya samjho

**Input.** Ek line me 3 poore numbers, `x`, `lo` aur `hi`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya numbers negative ho sakte hain? **Haan.** Toll plaza se pehle ki positions negative hain. Hamare checks sirf `<=`, `<` aur `>` use karte hain, jo negative numbers par bhi waise hi kaam karte hain.
- Kya sire andar hain? **Haan.** Bilkul `lo` par ya bilkul `hi` par khada truck andar hai, isliye jawab `NO` hai.
- Kya `lo` `hi` ke barabar ho sakta hai? **Haan.** Tab stretch ek hi point hai. Sirf us point par khada truck andar hai.
- Kya `int` kaafi hai? **Haan.** Hum sirf compare karte hain. Kuch joda ya guna nahi hota.

**Output.** Ek line par ek shabd: bahar ke liye `YES`, andar ke liye `NO`.

**Process.** Test karo ki truck andar hai ya nahi. Result ko palto. Agar palta hua result true hai to `YES` chhapo.

> **Note:** Maths me aap lo ≤ x ≤ hi likhte ho. Code me ye `&&` se jude 2 comparisons hone chahiye: `lo <= x && x <= hi`. C++ me `lo <= x <= hi` compile ho jaata hai par matlab kuch aur hota hai, aur Java me wo compile hi nahi hota.

## Hal tak pahuncho

Chalo kuch trucks haath se rakhte hain. In sab me stretch -400 se 600 tak hai.

**Udaharan 1:** `-250 -400 600` → `NO`

Kyun ye example? Ye pehla sample hai. -400 <= -250 true hai, aur -250 <= 600 true hai. Isliye inside true hai, aur `!inside` false hai. Dhyaan do ki -250, -400 se bada hai: sadak par wo plaza ke zyada paas hai.

**Udaharan 2:** `750 -400 600` → `YES`

Kyun ye example? Ye doosra sample hai. Pehla check, -400 <= 750, true hai. Doosra, 750 <= 600, false hai. Isliye inside false hai, aur `!inside` true hai. Truck camera ke aage nikal gaya hai.

**Udaharan 3:** `-400 -400 600` → `NO`

Kyun ye example? Truck bilkul shuruaat par hai. Dono checks true hain, kyunki `<=` sire ko shaamil karta hai. Jo program bahar ke liye `x <= lo` test karta hai wo yahan `YES` bolta hai, jo galat hai.

**Udaharan 4:** `-900 -400 600` → `YES`

Kyun ye example? Ye truck stretch se pehle hai, baad me nahi. Pehla check, -400 <= -900, false hai. Short-circuit ki wajah se doosra check dekha bhi nahi jaata. Jo program sirf `x > hi` check karta hai wo is truck ko chook jaata hai.

**Observations.**

- Bahar ki 2 sides hain: `lo` se pehle aur `hi` ke baad. Sahi jawab ko dono pakadni chahiye.
- Sire andar ke hain, isliye bahar strict `<` aur `>` use karta hai.
- Andar 2 checks ka ek `&&` hai. Bahar uska `!` hai.

### Brute force

Bina kisi logical operator ke, nested `if` andar wala jawab bana sakta hai:

```text
READ x, lo, hi
inside ← false
IF x >= lo:
    IF x <= hi:
        inside ← true
IF inside:
    PRINT "NO"
ELSE:
    PRINT "YES"
```

`else` hamare liye palatne ka kaam karta hai. Ye sahi hai, par ek idea ko 8 lines me phaila deta hai.

### Optimal

```text
READ x, lo, hi
inside  ← (lo <= x) AND (x <= hi)
outside ← NOT inside
IF outside:
    PRINT "YES"
ELSE:
    PRINT "NO"
```

C++ ya Java ki ek line me ye `if (!(lo <= x && x <= hi))` hai. Andar wale test ke around brackets matter karte hain. `!` `<=` se zyada kas ke judta hai, isliye unke bina `!` sirf `lo` par lagta, jo hamara matlab nahi hai.

**De Morgan ka niyam.** Aap bahar ko bina `!` ke bhi likh sakte ho. Niyam kehta hai:

```text
!(A && B)  is the same as  !A || !B
!(A || B)  is the same as  !A && !B
```

Yahan A hai `lo <= x` aur B hai `x <= hi`. `!A` hai `x < lo`, aur `!B` hai `x > hi`. Isliye `!(lo <= x && x <= hi)` wahi hai jo `x < lo || x > hi`. Zor se padho: "shuruaat se pehle, ya ant ke baad". Ye bahar ki 2 sides se milta hai.

> **Note:** Jab `!` brackets ke andar jaata hai, 2 cheezein badalti hain. Har comparison palat jaata hai (`<=` `>` ban jaata hai, `>=` `<` ban jaata hai), **aur** `&&` `||` ban jaata hai. Zyaadatar galtiyan doosra badlaav bhool jaati hain.

**Ek galat mod: aadha De Morgan.** Koi `!` ko andar dhakel deta hai par `&&` rakh leta hai: `!(lo <= x) && !(x <= hi)`. Iska matlab hai `x < lo && x > hi`: ek truck jo ek hi samay par shuruaat se pehle bhi hai aur ant ke baad bhi. Koi number dono nahi ho sakta, isliye ye hamesha `NO` chhapta hai. `750 -400 600` par ye `YES` ki jagah `NO` chhapta hai.

**Ek aur galat mod: sire.** `x <= lo || x >= hi` paas lagta hai, par ye 2 siron ko bahar rakh deta hai. `-400 -400 600` ke liye ye `YES` chhapta hai. Sire andar hain, isliye bahar ko `<` aur `>` chahiye.

**Ek chhota galat mod.** Sirf ek side check karna, jaise `!(x <= hi)`. Dono samples pass hote hain, kyunki koi bhi truck stretch se pehle nahi hai. -900 wala truck nikal jaata hai.

## Code likho

Submit se pehle ye check karo:

- Kya andar wala test `&&` se jude 2 comparisons hai, `lo <= x <= hi` nahi?
- Kya `!` se pehle poore andar wale test ke around brackets hain?
- Agar aapne De Morgan use kiya, to kya `&&` `||` bana?
- Kya sire `lo` aur `hi` `NO` dete hain?
- Kya aap bahar ke liye `YES` aur andar ke liye `NO` chhapte ho?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `-250 -400 600` par dry-run karte hain.

[[visual:outside-dry-run]]

| Step | x | lo | hi | inside | outside |
|---|---|---|---|---|---|
| read | -250 | -400 | 600 | – | – |
| inside | -250 | -400 | 600 | true | – |
| flip | -250 | -400 | 600 | true | false |

Phir `NO` chhapta hai.

**Time complexity (samay) kya hai?** O(1). 2 comparisons aur ek palat. Brute force bhi O(1) hai.

**Space complexity kya hai?** O(1): 3 numbers aur 2 flags.

**Dilchasp observations.**

- `!(lo <= x && x <= hi)` aur `x < lo || x > hi` hamesha ek hi jawab dete hain. Aap dono ko har test par chalakar ye jaanch sakte ho.
- Pehle aasaan sawaal likhna aur phir use palatna ek safe aadat hai. Andar wala test galat karna mushkil hai, aur `!` koi galti nahi jodta.
- Yahan negative numbers ko koi khaas dhyaan nahi chahiye, kyunki comparisons 0 ki dono taraf ek jaise kaam karte hain.

**Aam galtiyan.**

- `!(lo <= x) && !(x <= hi)`: aadha De Morgan, jo kabhi true nahi hota.
- `x <= lo || x >= hi`: sire bahar gine gaye.
- Bina brackets ke `!lo <= x && x <= hi`: `!` sirf `lo` ko lagta hai.
- Sirf `x > hi` check karna aur `lo` se pehle wale trucks bhool jaana.

> **Note:** Kisi bhi range check ke liye 5 jagah test karo: har sira, har sire se 1 kadam bahar, aur beech ka ek point. Yahan wo -400, 600, -401, 601 aur 0 jaisa kuch hai.

**Related problems.** `scholarship-eligible` 2 groups ko `||` se jodta hai. `same-parity-both` poochhta hai "dono even ya dono odd", 2 groups wala ek aur rule.

**Interview follow-up.** Highway par ab 2 cameras hain, ek `lo1`..`hi1` ke liye aur ek `lo2`..`hi2` ke liye. Kaise check karoge ki truck ko koi bhi nahi dekhta? "Camera 1 dekhta hai" aur "camera 2 dekhta hai" ko 2 andar wale tests ki tarah likho. Phir "koi nahi dekhta" hai `!(seen1 || seen2)`, jise De Morgan `!seen1 && !seen2` bana deta hai.

**Andar wala test likho, phir use `!` se palto, aur yaad rakho ki De Morgan `&&` ko `||` bana deta hai.**
