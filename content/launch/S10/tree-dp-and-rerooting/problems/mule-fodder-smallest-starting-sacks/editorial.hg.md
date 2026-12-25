## Samasya

**Sabse kam chaara batao jisse khachchar har gaon jaakar wapas aa sake.**

```text
Input      Output
4          2
0 1 20 0
1 1 3
3 2 4
```

Gaon 3 wali branch chaara badhati hai, to wo pehle, sirf 2 kg se. Gaon 2 wali branch ghatati hai aur baad me hoti hai, jab stock bada hai.

## Samasya samjho

- Branch ek gaon, uske aage ka sab, aur us tak ka raasta hai.
- Har raasta ek baar jaane aur ek baar aane me chalta hai.
- Stock har pal check hota hai, raaste ke beech me bhi.

> **Note:** Jawab 32 bits se bada ho sakta hai, to 64-bit integers lo.

## Hal tak pahuncho

### Example 1: ek sasta faayda aur ek mehnga ghaata

Gaon 1 ki do branches hain aur koi gift nahi. Branch A ko 2 kg chahiye aur wo 6 kg badha deti hai. Branch B ko 7 kg chahiye aur wo 7 kg ghata deti hai. A pehle ho to sirf 2 kg, kyunki A ke baad 8 hain. B pehle ho to 7 kg.

**Kyun ye example?** Isse dikhta hai ki kul kharcha wahi rehta hai, sirf order se jawab badalta hai.

### Brute force

Visited gaon ke saare sets par har order dhoondho. Exponential hai, sirf 15 gaon tak chalta hai.

### Optimal

Branch ko do numbers se bayan karo: `need`, use poora karne ka kam se kam stock, aur `change`, baad ka stock minus pehle ka. Lagataar do branches bhi aisa hi pair banati hain, to poora tree neeche se upar ban sakta hai. Gaon par faayde wali branches pehle lo, kyunki wo aage wali ki madad hi karti hain; unme chhoti need pehle. Phir ghaate wali; do padosi ko swap karke dikhta hai ki bada `need + change` pehle aana chahiye. Neeche jao, gift lo, children isi order me jodo, wapas aao aur naya pair banao.

## Code likho

Input padho, `smallestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mule-fodder-smallest-starting-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har branch ko sirf need se sort karna. Chhoti need wali ghaate ki branch baad wali ka chaara kha jaati hai.

**Jab har kaam ki ek need aur ek badlaav ho, to har node par exchange argument se sort karo.**
