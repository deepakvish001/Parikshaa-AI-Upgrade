## Samasya

**Har jagah ke liye gino ki kitni nested convex deewarein use andar rakhti hain, ya deewar par ho to -1.**

```text
Input   Output
2       2 1 -1 0 -1
4
-2 -2
2 -2
2 2
-2 2
4
-5 -5
-5 5
5 5
5 -5
5
0 0
3 0
2 1
9 9
-5 0
```

Point `(0, 0)` chhote aur bade dono square ke andar hai, to 2. `(3, 0)` dono ke beech, to 1. `(2, 1)` aur `(-5, 0)` deewar par hain, aur `(9, 9)` dono ke bahar.

## Samasya samjho

- Deewar par jagah ho to -1, chahe aur deewarein use ghere hon.
- Deewarein kisi bhi kram me aati hain.
- Deewar clockwise bhi di ja sakti hai.

> **Note:** Deewarein nested hain, to bada area matlab deewar bahar ki taraf.

## Hal tak pahuncho

### Example 1: teen gherey

Aadhi side 1, 4 aur 9 wale squares aur point `(2, 2)` lo. Bahar se andar: 9 wala rakhta hai, 4 wala rakhta hai, 1 wala nahi aur point us par bhi nahi. Jawab 2.

**Kyun ye example?** Isse dikhta hai ki search pehli aisi deewar par rukti hai jo point ko nahi rakhti.

### Brute force

Har jagah ke liye har deewar ki har side jaancho. Ye lagbhag 750 million side tests hain.

### Optimal

Clockwise deewaron ko ulta karo. Area se sort karo, bada pehle. Ek deewar ke liye corner 0 se triangles ka fan banao: point side 0-1 ke right ya side 0-last ke left ho to bahar. Warna binary search se aakhri corner i nikaalo jiske left me point ho, phir side i se i+1 dekho. Wahan, ya corner 0 wali do sides par, zero ho to deewar par. Deewaron ke beech binary search karo ki kitni strictly rakhti hain, phir dekho ki agli deewar point se guzarti hai ya nahi.

## Code likho

Input padho, `wallsAround` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-walls-around-each-lamp-run]]

Time complexity O((total + q · log m · log s)) hai aur extra space O(total corners) hai.

Aam galti: corner 0 wali sides ka alag check bhool jaana.

**Nesting polygons ke set ko ek sorted list bana deti hai.**
