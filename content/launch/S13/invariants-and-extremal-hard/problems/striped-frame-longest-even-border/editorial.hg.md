## Samasya

**Sticks ki har range ke liye aise group ka sabse bada even total batao jiski sabse lambi stick baaki ke jod se chhoti ho.**

```text
Input           Output
6 2             24
4 40 3 6 10 4   0
1 6
2 4
```

40 kaam nahi aa sakti. Baaki 27 hai, aur 3 ke bina 24, jisme 10, 14 se chhota hai. 40, 3 aur 6 me kuch fit nahi hota.

## Samasya samjho

- Frame ki sabse lambi stick baaki ke jod se strictly chhoti honi chahiye.
- Frame ka total even hona chahiye.
- Koi group na bane to jawab `0` hai.

> **Note:** Total 32 bits se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: ek odd stick jo mushkil karti hai

Sticks 1, 8, 4, 4 lo. Total 17 odd hai, to ek odd stick jaani chahiye, aur wo sirf 1 hai. Tab 8, 4 + 4 se chhoti nahi hai. Matlab 8 wala koi frame nahi. Use hatao: 1, 4, 4 ka total 9 hai, aur 1 ke bina 4, 4 fail hota hai. Aakhir me jawab 0 hai.

**Kyun ye example?** Isse dikhta hai ki parity theek karna aur sabse lambi stick ek saath check karni hai.

### Brute force

Range ke saare groups try karo. 50 sticks par hi ye 10^15 groups hain.

### Optimal

Maano `M` bachi hui sabse lambi stick hai. Total odd ho to har even group me kam se kam sabse chhoti odd stick `o` jitni kami hogi, to total minus `o` sabse achhi ummeed hai. `M` fit ho to yahi lo. `M` fit na ho to `M` wala har chhota group bhi fail hota hai, to `M` bekaar hai: hatao. Tab `M ≥ rest - o` aur `o ≤ M`, to rest zyada se zyada `2M` hai, aur total do tihai ya kam reh jaata hai. Isliye drops 80 se kam hain. Sparse table range ko todkar agli sabse lambi stick deti hai.

## Code likho

Input padho, `evenFrames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:striped-frame-longest-even-bor-run]]

Time complexity O(n log n + q log² A), A is the largest total hai aur extra space O(n log n) hai.

Aam galti: frame milne ke baad odd stick hataana. Tab ho sakta hai sabse lambi stick fit na ho.

**Agar extreme element sabse achhe saathiyon ke saath bhi fail hai, to sabke saath fail hai, use hata do.**
