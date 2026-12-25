## Samasya

**Wo tukde gino jisme kam se kam ek cash bill ho aur UPI bills cash se dugne hon.**

```text
Input   Output
5       3
UCUKU
```

`U` = +1, `C` = -2, `K` = 0 lene par 0 se 5 bills ke baad chalta total 0, 1, -1, 0, 0, 1 hai. Barabar values se 4 jode bante hain, aur akela card bill unme se ek hai, to 3 bachte hain.

## Samasya samjho

- Tukda lagaatar hona chahiye.
- Card bills ratio nahi badalte.
- Sirf card wale tukde me 0 UPI aur 0 cash hai, par wo saaf nahi.

> **Note:** Sahi weight dete hi "dugna" sawaal "jod zero" ban jaata hai.

## Hal tak pahuncho

### Example 1: ek saaf group ke aas-paas cards

`KUUCK` lo. Totals 0, 0, 1, 2, 0, 0 hain. Value 0 chaar baar aati hai, yaani 6 jode. Unme do akele card bills hain, pehla aur aakhri `K`. Jawab 4 hai: `UUC`, dono taraf cards ke saath ya bina.

**Kyun ye example?** Isse zero jod wale jode bhi dikhte hain aur ye bhi ki sirf card wale kyun hatane hain.

### Brute force

200000 lambi string ke 20 billion tukdon me se har ek check karo. Bahut slow.

### Optimal

Tukda balanced tab hai jab usse pehle ka chalta total uske aakhir ke total ke barabar ho. To chalte hue pehle ke barabar totals ki ginti jodo. Bina cash wale balanced tukde me UPI bhi nahi, to wo sirf cards ka hai. Inhe chalu card run ki lambai se gino aur ghatao. Ginti karib 20 billion tak ja sakti hai, to 64-bit lo.

## Code likho

Input padho, `ratioStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:upi-twice-cash-bill-stretches-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf card wale tukde bhoolna, ya ginti 32-bit `int` me rakhna.

**Tay ratio zero jod ban jaata hai, aur zero jod barabar prefix totals ke jode hain.**
