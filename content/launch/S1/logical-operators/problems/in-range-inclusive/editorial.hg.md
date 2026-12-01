## Samasya

**`x`, `lo` aur `hi` padho (−10^9 se 10^9 tak, `lo ≤ hi` ke saath). Agar `lo ≤ x ≤ hi`, dono ends shaamil, to `INSIDE` chhapo. Warna `OUTSIDE` chhapo.**

```text
Input:  35 20 40
Output: INSIDE
```

Ye poori programming me `&&` ka sabse aam use hai: check karna ki value ek range me hai. Maths me aap lo ≤ x ≤ hi ek saath likhte ho. Code me ise 2 comparisons me todna padta hai. Ye problem isi "kyun" ke baare me hai, aur 2 ends ke baare me.

## Samasya samjho

**Input.** Ek line me 3 poore numbers: reading `x`, phir `lo`, phir `hi`. Starter ne unhe pehle se `int` variables me padh liya hai.

- Kya ends andar hain? **Haan.** Bilkul `lo` par ya bilkul `hi` par wali reading `INSIDE` hai. Isliye hum `<` nahi, `<=` use karte hain.
- Kya numbers negative ho sakte hain? **Haan.** Freezer ka band −30 se −18 ho sakta hai. Code ko waise hi chalna chahiye.
- Kya `lo` `hi` ke barabar ho sakta hai? **Haan.** Tab band me sirf ek value hai, aur sirf wahi value `INSIDE` hai.
- Kya `lo` `hi` se bada ho sakta hai? **Nahi.** Statement `lo ≤ hi` ka vaada karta hai.
- Kya `int` kaafi hai? **Haan.** Hum sirf compare karte hain. Kuch joda nahi jaata, isliye overflow nahi ho sakta.

**Output.** Bilkul 1 line: `INSIDE` ya `OUTSIDE`.

**Process.** Reading tab andar hai jab 2 baatein dono sach hon: wo `lo` se neeche nahi, aur `hi` se upar nahi. "Dono" ka matlab AND.

> **Note:** Statement me "beech me" 2 comparisons chhupata hai. Hamesha poochho: kya ends shaamil hain? Yahan hain, isliye dono comparisons `<=` use karte hain. Agar ends bahar hote, to dono `<` use karte.

## Hal tak pahuncho

Chalo Shabana ke saath kuch chambers check karte hain.

**Udaharan 1:** `35 20 40` → `INSIDE`

Kyun ye example? Ye pehla sample hai. `20 <= 35` true hai aur `35 <= 40` true hai. `&&` ki dono sides true hain, isliye reading andar hai.

**Udaharan 2:** `41 20 40` → `OUTSIDE`

Kyun ye example? Ye doosra sample hai, band se bas 1 upar. `20 <= 41` true hai, par `41 <= 40` false hai. Ek false side AND ko false kar deti hai. Yahi wo input bhi hai jo C++ me maths jaise `lo <= x <= hi` ki pol kholta hai, jaise hum dekhenge.

**Udaharan 3:** `20 20 40` → `INSIDE`

Kyun ye example? Reading bilkul `lo` par baithi hai. `20 <= 20` true hai. `lo < x` wala program yahan false kehta hai aur `OUTSIDE` chhapta hai. Range ke zyadatar bugs ends par hi rehte hain.

**Udaharan 4:** `-7 -10 -5` → `INSIDE`

Kyun ye example? Zero se neeche ka band. `-10 <= -7` true hai, aur `-7 <= -5` true hai. Negative numbers bhi wahi rule maante hain. Ye C++ chain ko ulti disha me bhi tod deta hai.

**Observations.**

- Range check hamesha 2 comparisons hai, har end ke liye ek.
- 2 comparisons `&&` se jude hote hain, kyunki dono sach hone chahiye.
- Har comparison ke beech me `x` aata hai: `lo <= x` aur `x <= hi`. Ise zor se padhna, "lo se x tak, x se hi tak", order sahi rakhta hai.

### Brute force

Reading ko band me clamp karo, phir dekho kya wo hili:

```text
READ x, lo, hi
clamped ← min(max(x, lo), hi)
IF clamped = x:
    PRINT "INSIDE"
ELSE:
    PRINT "OUTSIDE"
```

`max(x, lo)` neechi reading ko `lo` tak upar dhakelta hai. `min(..., hi)` oonchi reading ko `hi` tak neeche kheenchta hai. Agar dono me se kisi ko kuch nahi karna pada, to `x` pehle se andar tha. Ye sahi hai, par padhne me paheli hai. `&&` wala roop rule ko seedha kehta hai.

### Optimal

```text
READ x, lo, hi
IF lo ≤ x AND x ≤ hi:
    word ← "INSIDE"
ELSE:
    word ← "OUTSIDE"
PRINT word
```

Pehle sample par dono comparisons true hain, isliye `word` `INSIDE` hai. Doosre par `41 <= 40` false hai, isliye `else` block `word` ko `OUTSIDE` set karta hai.

**Ek galat mod: C ya C++ me `lo <= x <= hi`.** Ye bilkul maths jaisa dikhta hai, aur compile ho jaata hai:

```text
if (lo <= x <= hi)
```

Par C++ ise maths ki tarah nahi padhta. Wo ise left se right, `(lo <= x) <= hi` ki tarah padhta hai. Pehla hissa, `lo <= x`, ek true ya false hai. C++ use 1 ya 0 bana deta hai. Phir wo `1 <= hi` ya `0 <= hi` check karta hai. `x` ki value gayab ho gayi. `41 20 40` ke liye wo `20 <= 41` check karta hai, jo 1 deta hai, aur phir `1 <= 40`, jo true hai. To wo bahar wali reading ke liye `INSIDE` chhapta hai. `-7 -10 -5` ke liye wo `1 <= -5` check karta hai, jo false hai, aur andar wali reading ke liye `OUTSIDE` chhapta hai. Dono taraf galat.

> **Note:** Java me `lo <= x <= hi` compile hi nahi hota. `lo <= x` ek `boolean` hai, aur Java `boolean` ko `int` se compare nahi karta. Compiler aapko rok deta hai. C++ me aisa koi pehredaar nahi, isliye rule aapko khud yaad rakhna hai: `lo <= x && x <= hi` likho.

> **Note:** Python alag hai. Python me `lo <= x <= hi` ka sach me matlab `lo <= x and x <= hi` hai, isliye wahan ye sahi hai. Ye aadat C, C++ ya Java me mat le jao.

**Ek aur galat mod: ends par `<`.** `lo < x && x < hi` dono samples pass kar leta hai, kyunki koi bhi end par nahi baitha. Ye `20 20 40` aur `40 20 40` par fail hota hai. Statement ne kaha tha "dono ends shaamil". Wahi ek phrase `<=` tay karta hai.

**Ek chhota galat mod: `||`.** `lo <= x || x <= hi` paas lagta hai, par kyunki `lo ≤ hi`, har number ya to kam se kam `lo` hai ya zyada se zyada `hi`. Condition hamesha true hai, aur har reading `INSIDE` chhapti hai.

## Code likho

Submit se pehle ye check karo:

- Kya 2 poore comparisons hain, `lo <= x` aur `x <= hi`?
- Kya wo `&&` (Python me `and`) se jude hain, `||` se nahi?
- Kya dono `<=` use karte hain, kyunki dono ends shaamil hain?
- Kya aapne C, C++ aur Java me `lo <= x <= hi` se bacha?
- Kya shabd `INSIDE` aur `OUTSIDE` capital letters me hain?

[[code-tabs]]

## Jaancho aur seekho

Chalo code ko sample `35 20 40` par dry-run karte hain.

[[visual:range-band-dry-run]]

| Step | x | lo | hi | word |
|---|---|---|---|---|
| read | 35 | 20 | 40 | – |
| check | 35 | 20 | 40 | – |
| inside | 35 | 20 | 40 | INSIDE |

Phir `INSIDE` chhapta hai. Is input ke liye `else` block kabhi nahi chalta.

**Time complexity (samay) kya hai?** O(1). 2 comparisons aur 1 print. Brute force bhi O(1) hai: ek `max`, ek `min` aur ek comparison.

**Space complexity kya hai?** O(1): 3 numbers aur ek word.

**Dilchasp observations.**

- Ulta, "bahar", `x < lo || x > hi` hai. Ye De Morgan hai: `lo <= x && x <= hi` ka NOT har comparison ko palat deta hai aur `&&` ko `||` bana deta hai.
- Agar `&&` ki right side false hai, to left side phir bhi pehle check hui thi. Agar left side false hai, to right side skip hoti hai. Yahan dono order ek hi jawab dete hain.
- 5 tests kisi bhi range ko cover karte hain: `lo` par, `hi` par, `lo` se thoda neeche, `hi` se thoda upar, aur beech me.

**Aam galtiyan.**

- C++ me `lo <= x <= hi`, jo compile hota hai aur galat jawab deta hai.
- `<=` ki jagah `<`, jo 2 ends ko bahar phenk deta hai.
- `&&` ki jagah `||`, jo har reading ko andar aane deta hai.
- `x` aur `lo` ki adla-badli, jaise `x <= lo`, jo galat side test karta hai.

> **Note:** Range test karte waqt hamesha zero se neeche ka ek band shaamil karo. Kai bugs, jaise C++ chain, positive numbers par theek dikhte hain aur sirf tab toot-te hain jab `hi` negative ho.

**Related problems.** `weekend-or-holiday` comparisons ko `||` se jodta hai. `outside-range-not` ulta jawab maangta hai aur dikhata hai ki `!` aur De Morgan range ko kaise palat-te hain.

**Interview follow-up.** Ek chamber me 2 safe bands hain, aaloo ke liye 2 se 4 degrees aur pyaaz ke liye 10 se 13, ek hi kamre me. Kaise check karoge ki reading kisi bhi band me hai? 2 range checks ko `||` se jodo: `(2 <= x && x <= 4) || (10 <= x && x <= 13)`. Brackets zaroori nahi, kyunki `&&` pehle hota hai, par wo padhna aasaan banate hain.

**Code me range `&&` se jude 2 comparisons hai, kabhi `lo <= x <= hi` nahi.**
