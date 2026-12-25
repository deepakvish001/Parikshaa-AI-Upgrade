## Samasya

**k by k grid me actors 1 se k aise rakho ki saare above aur left niyam poore hon, warna -1 print karo.**

```text
Input   Output
3 2 1   0 0 3
3 1     1 0 0
1 2     0 2 0
2 3
```

Above niyam rows ko 3, 1, 2 ke kram me baandhte hain. Ek left niyam ko columns me 2, 3 se pehle chahiye, aur 1, 2, 3 wala order ye karta hai.

## Samasya samjho

- Above niyam sirf rows ki baat karta hai. Left niyam sirf columns ki.
- Actors ek row me ho sakte hain, par har ek ko alag row aur alag column dena hamesha allowed hai.
- Kisi bhi list me loop ho to koi grid nahi banta.

> **Note:** Koi bhi sahi grid chalta hai, isliye koi khaas grid dhoondhne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: chaar actors aur ek chhoti chain

4 actors lo, above niyam 4 2 aur 2 1, aur left niyam 1 4. Row order 3, 4, 2, 1 ho sakta hai. Column order 1, 2, 3, 4 hai. To actor 3 row 1, column 3 par baithta hai, actor 4 row 2, column 4 par, actor 2 row 3, column 2 par, aur actor 1 row 4, column 1 par.

**Kyun ye example?** Actor 3 par koi niyam nahi, wo kahin bhi ja sakta hai, aur actor 1 rows me aakhri par columns me pehla hai. Isse dikhta hai ki dono order bilkul alag hain.

### Brute force

Actors ki har line ko rows ke liye try karke above niyam check karo, phir columns ke liye yahi karo. Lines ki ginti k factorial hai, isliye 400 actors se bahut pehle ye fail ho jaata hai.

### Optimal

Har above niyam ke liye a se b tak ek arrow banao. Topological sort kisi actor ko tabhi uthata hai jab kisi ko uske upar hona baaki na ho, isliye uska order har niyam maanta hai. Agar kuch actors kabhi uthe hi nahi, to arrows me loop hai. Left niyam ke saath bhi yahi karo. Phir actor x apni dono jagahon wale cell me jaata hai. Saari jagahein alag hain, isliye do actors ek cell me nahi aate.

## Code likho

Input padho, `placeActors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-places-on-the-shot-gri-run]]

Time complexity O(k² + r + c) hai aur extra space O(k² + r + c) hai.

Aam galti: rule chain ki depth ko row number banana. Tab do free actors ko ek hi row aur column milta hai aur ek doosre par likh jaata hai.

**Jab do tarah ke niyam ek doosre ko chhoote hi nahi, to unhe alag alag solve karo.**
