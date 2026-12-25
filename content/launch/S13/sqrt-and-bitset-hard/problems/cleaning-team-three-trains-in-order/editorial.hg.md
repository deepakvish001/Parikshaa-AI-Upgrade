## Samasya

**Har sawaal me line `a` ki wo trains gino jinke baad `w` minute ke andar `b` ki train aur phir `v` minute ke andar `c` ki train mil sakti hai.**

```text
Input       Output
3 12 2      1
3 1 5 9     2
2 2 6
2 4 12
1 2 3 1 2
1 2 3 1 6
```

`v = 2` par sirf chain 1, 2, 4 chalti hai. `v = 6` par chain 5, 6, 12 bhi chalti hai, isliye jawab 1 aur 2 hain.

## Samasya samjho

- `b` ki agli train hamesha sahi nahi hoti; kabhi baad wali chahiye.
- Intezaar 0 ho sakta hai, aur window ke dono siray gine jaate hain.
- Chhoti lines bahut saari ho sakti hain, badi lines nahi.

> **Note:** Chain ko ant se dekho: `b` ki train achhi hai ya nahi, ye `a` par nirbhar nahi karta.

## Hal tak pahuncho

### Example 1: ek bit ko chauda karna

Maano line `c` ki train minute 10 par hai aur `v = 4`. Sirf bit 10 wali row 1 ke shift ke baad bits 9 aur 10 banti hai, phir 2 ke shift ke baad 7 se 10. Chaudai 4 hai aur 5 chahiye, to aakhri shift 1 hai: bits 6 se 10.

**Kyun ye example?** Aakhri shift kata hua hai. 4 ka poora shift 7 minute ke intezaar ko bhi maan leta.

### Brute force

Teeno lines par chalna ek sawaal me 66000 steps tak leta hai, kul karib 1.3 billion steps.

### Optimal

Har line ko `T` bits ki row rakho. `c` ki row ko `v` se chauda karo, `b` se AND karo, `w` se chauda karo, `a` se AND karo, gino. Har baar chauda karne me 782 words ke zyada se zyada 8 shifts lagte hain. Taiyaar rows sirf zyada trains wali lines ki rakho; wo kam hoti hain. Baaki rows tab banao jab sawaal unhe maange.

## Code likho

Input padho, `cleaningStarts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cleaning-team-three-trains-in-run]]

Time complexity O(sum of s + q · (T / 64) · log w) hai aur extra space O(sum of s + √(sum of s) · T / 64) hai.

Aam galti: line `b` ki pehli train le lena aur agli trains ko dekhna hi nahi.

**Ek shift aur ek OR saari trains ko ek saath khiska dete hain.**
