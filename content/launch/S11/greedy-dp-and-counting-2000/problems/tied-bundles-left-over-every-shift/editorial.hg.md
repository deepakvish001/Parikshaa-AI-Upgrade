## Samasya

**Har bundle block ke ant ka pile size jodo.**

```text
Input       Output
5           22
1 1 2 1 1
```

Pehle bundle se shuru karne par pehle teen bundles level 3 ke ek bundle me bandh jaate hain, to sizes 1, 1 aur 1 hain.

## Samasya samjho

- Sirf upar wale do bundles bandh sakte hain, to bundles ka kram matter karta hai.
- Ek naya bundle ties ki poori chain shuru kar sakta hai.
- Har shift khaali pile se shuru hoti hai.

> **Note:** Shifts karib 5 billion hain, to unki piles ek-ek karke nahi ban sakti.

## Hal tak pahuncho

### Example 1: ek chain jo ek bundle ka intezaar karti hai

`3 1 1 2` lo, pehle bundle se shuru. Sizes 1, phir 2, phir 2 hain (do ones bandh kar 2 bante hain). Aakhri bundle us 2 se milta hai: `3 2 2` se `3 3` aur phir `4`, size 1.

**Kyun ye example?** Isse dikhta hai ki neeche wala bundle tabhi badalta hai jab uske baad ka block usi level ka ek akela bundle ban jaaye.

### Brute force

Har start se asli pile par bundles daalo. Karib `n^2/2` steps lagte hain.

### Optimal

Start `x` fix karo. Uska neeche wala bundle level `v` ka hai aur `m` tak ke block se bana hai. Baad ke bundles upar apni alag pile banate hain, jaise shift `m + 1` se shuru hui ho. Wo neeche wale ko tabhi chhoote hain jab level `v` ka ek bundle ban jaayein, kisi point `e` par. To level `v + 1` ka end `e` hai. `m` se `e - 1` par khatam hone wali shifts ke sizes neeche ka 1 aur start `m + 1` ke sizes hain, jinka sum level `v` ke liye pehle se rakha hai. Agar wo start level `v` tak pahunchta hi nahi, to har bache end ke liye 1 aur uska poora total jodo. Koi level `30 + 16` se upar nahi ja sakta, to har start ko 50 se kam steps chahiye.

## Code likho

Input padho, `totalLeft` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tied-bundles-left-over-every-s-run]]

Time complexity O(n · L), L is the largest level, below 47 hai aur extra space O(n · L) hai.

Aam galti: jab neeche wala bundle aur nahi badh sakta, tab upar wali pile bhool jaana.

**Block ki pile uska neeche wala block aur ek independent pile hai, to block se block par jump karo.**
