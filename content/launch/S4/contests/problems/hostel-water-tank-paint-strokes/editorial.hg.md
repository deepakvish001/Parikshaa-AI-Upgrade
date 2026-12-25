## Samasya

**Sabse kam strokes batao, har ek gol deewar ke ek hisse par ek coat, jinse panel `i` ko theek `h_i` coats milein.**

```text
Input     Output
4         4
3 0 2 4
```

Circle par zaroorat 3, 0, 2, 4 aur phir 3 hai. Ye 2 aur 2 badhti hai, to 4 strokes shuru hone hi chahiye. Sabse badi zaroorat bhi 4 hai.

## Samasya samjho

- Stroke saath-saath wale panels ka hissa hai, aur panel `n` se panel `1` par ja sakta hai.
- Stroke poora circle bhi ho sakta hai.
- Zaroorat se zyada coats nahi de sakte.

> **Note:** Seedhi deewar par badhaav ka jod hi jawab hai. Circle me koi pehla panel nahi hota, aur poore chakkar ka koi start hi nahi.

## Hal tak pahuncho

### Example 1: aisi deewar jahan sabse badi zaroorat jeetti hai

Tanki par zaroorat 6, 8, 7 hai. Sirf 6 se 8 ka badhaav hai, jo 2 hai. Par panel 2 ko 8 coats chahiye. Chhe poore chakkar ke baad 0, 2, 1 bachta hai, jisme 2 strokes lagte hain. Kul 8.

**Kyun ye example?** Sirf badhaav 2 kehta hai, isliye doosri seema zaroori hai.

### Brute force

Har state par saare strokes try karo. States ki ginti saari zarooraton ke product jaisi badhti hai, to ye sirf bahut chhoti deewar par chalta hai.

### Optimal

R circle par `max(0, h_i - h_(i-1))` ka jod maano. Har adhoora stroke ek panel par shuru hota hai, aur badhaav ki har unit ko apna start chahiye, to kam se kam R strokes. Sabse unche panel ko kam se kam `max h` strokes chahiye. Agar R maximum se kam nahi, to coats ko layers me kaato: har layer kuch arcs ya ek poora chakkar hai, aur theek R arcs bante hain. Warna bina toot wali layers poore chakkar hain, aur total `max h` hai. Isliye jawab `max(R, max h)` hai.

## Code likho

Input padho, `minStrokes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-water-tank-paint-stroke-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: circle ko kahin se kaat kar seedhi deewar wala formula lagana.

**Circle me majboori wale starts aur sabse uncha akela point, dono check karo.**
