## Samasya

**Zyada se zyada kitne stations par dono trains ek hi order me jaati hain.**

```text
Input       Output
5 5         3
5 2 8 9 4
2 9 5 8 4
```

Doosre route par stations 2, 8 aur 4 positions 0, 3 aur 4 par khade hain, jo badhti hain. Chaar stations ka koi chunav nahi badhta.

## Samasya samjho

- `a` aur `b` routes hain, isliye order matter karta hai.
- Ek route ke andar koi code do baar nahi aata.
- Koi common station na ho to jawab 0 hai.

> **Note:** Station codes se order ka kuch pata nahi chalta. Sirf positions batati hain.

## Hal tak pahuncho

### Example 1: ek station jo bahut pehle aa jaata hai

Pehla route 6, 1, 2, 3 ho aur doosra 1, 2, 3, 6. Pehle route ki positions 3, 0, 1, 2 hain. 3 pehle le lo to sirf ek station milta hai. Ends pehle 3, phir 0, phir 0 aur 1, phir 0, 1 aur 2 bante hain, to jawab 3 hai.

**Kyun ye example?** Isse dikhta hai ki station ko turant le lena baaki kaiyon ko rok sakta hai.

### Brute force

Pehle route ke stations ka har group try karo aur doosre par check karo. Ye exponential hai. Dono prefixes ki table behtar hai, par 60000 guna 60000 yaani 3.6 billion cells.

### Optimal

Station doosre route par ek hi baar aata hai, to use wahan ki position se badal do. Chunav dono routes par ek order me tabhi hai jab ye positions badhti hon. Har length ke liye wo sabse chhoti position rakho jis par badhta chunav khatam ho sake. Ye list sorted rehti hai, to binary search pehla aisa end dhoondhta hai jo nayi position se chhota nahi, aur use badalte ho ya naya jodte ho. List ki length hi jawab hai.

## Code likho

Input padho, `sharedStops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-common-order-of-two-li-run]]

Time complexity O((n + m) · log n) hai aur extra space O(n + m) hai.

Aam galti: positions ki jagah station codes ko compare karna.

**Repeat na hon to do lists ka sawaal ek list ka ban jaata hai.**
