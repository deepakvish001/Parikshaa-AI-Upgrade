## Samasya

**East aur north wali wo walks gino jo talaab ko kabhi na chhuein.**

```text
Input     Output
3 3       2
1 1 2 2
```

C(6, 3) = 20 walks hain. y = 1 ya 2 par west se, ya x = 1 ya 2 par south se ghusne wali 18 hain, to 2 bachti hain.

## Samasya samjho

- Talaab dhake pattharon ka rectangle hai.
- Walk kai dhake patthar chhu sakti hai, par pehla sirf ek hota hai.
- Gate par talaab ho to jawab 0.

> **Note:** Bageeche me 4 · 10^10 tak patthar hain, isliye table nahi chalegi.

## Hal tak pahuncho

### Example 1: ek patthar ka talaab

2 by 2 bageeche me (1, 1) par talaab, 6 walks hain. West se (0, 1) par ghusna 1 · 2 = 2, aur south se (1, 0) par 1 · 2 = 2. To 6 - 4 = 2 bachi.

**Kyun ye example?** Isse dikhta hai ki ek dhake kone me do taraf se ghus sakte hain.

### Brute force

Saare pattharon par table O(n · m) leti hai.

### Optimal

Buri walk ka pehla dhaka patthar west kinaare (x = x1) par hota hai jahan x1 - 1 se ghuse, ya south kinaare (y = y1) par jahan y1 - 1 se ghuse. Ye do tarah kabhi overlap nahi karti, kyunki ek ka aakhri kadam east hai aur doosri ka north. Har aise patthar ke liye gate se usse pehle wale patthar tak ki walks ko us patthar se mandir tak ki walks se guna karo, jo talaab me kahin bhi ja sakti hain. In sab ko C(n + m, n) se ghatao. Factorials se ye O(n + m) hai.

## Code likho

Input padho, `countWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-walk-around-square-pond-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har dhake patthar se guzarne wali walks ghatana, jisse ek walk kai baar ginti hai.

**Har buri walk ko uske pehle bure kadam par gino.**
