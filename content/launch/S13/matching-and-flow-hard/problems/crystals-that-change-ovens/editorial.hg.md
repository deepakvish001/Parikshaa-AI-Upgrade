## Samasya

**Har event ke baad, ab tak aaye saare crystals ko sukhane ka sabse sasta tarika nikaalo.**

```text
Input     Output
2 4       2
1 1       4
1 9 2 3   13
1 9 1 8   9
1 9 4 5
2 2
```

Prices 2, phir 1 + 3 = 4, phir 4 + 9 = 13 hain. Oven 2 ka naya place 9 - 5 = 4 bachata hai, to aakhri price 9 hai.

## Samasya samjho

- Koi crystal kisi jagah par fix nahi hota. Har event ke baad sirf kul jod kaam ka hai.
- Shelf ek aise oven jaisi hai jisme endless places hain.
- Naya place price ko kabhi nahi badhata.

> **Note:** Jod `2 · 10^13` tak ja sakta hai, isliye 64 bits lo.

## Hal tak pahuncho

### Example 1: do ovens se hokar ek dhakka

Dono ovens me ek ek place hai. Crystal A ke prices 9, 2, 3 hain aur wo oven 1 me hai. Crystal B aata hai, prices 9, 1, 8. Seedha oven 2 me wo 8 jodta hai. Agar wo A ko oven 2 me bheje, to 1 + (3 - 2) = 2 jodta hai. Chain sasti hai.

**Kyun ye example?** Naye crystal ki best jagah bhari hai, aur best jawab ek purane crystal ko hilata hai.

### Brute force

Har event ke baad sab kuch phir se solve karo. 20000 events aur hazaaron places ke saath ye kabhi khatam nahi hoga.

### Optimal

Jagahon ko nodes maano. `x` se `y` ki edge ki cost `x` me baithe crystals me sabse chhota `price_y - price_x` hai. Ise is jodi ke heap se lo, aur jo crystal ja chuka hai uski entry hata do. Naya crystal apne prices se shuru karta hai, aur chain khaali place wali jagah par khatam hoti hai. `j` ke naye place ke liye har jagah 0 se shuru hoti hai aur chain `j` par khatam hoti hai. `m + 1` nodes par Bellman-Ford chain dhoondh leta hai. Purana plan best tha, to koi loop negative nahi, aur ek chain kaafi hai.

## Code likho

Input padho, `ovenCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crystals-that-change-ovens-run]]

Time complexity O(q · (m^3 + m^2 log q)) hai aur extra space O(q · m^2) hai.

Aam galti: sirf naye crystal ko hilana, ya uske baad sirf ek purane ko.

**Bahut items aur kam boxes: boxes ko graph banao, aur items heaps se chuno.**
