## Samasya

**Penalty wale linear model ko bilkul sahi rakho jab trips aati, jaati aur theek hoti hain, aur kabhi bhi guess ka jawab do.**

```text
Input       Output
1           2.400000 0.200000
1 1.0 7     6.000000 1.500000
add 6.0 2   5.000000 2.000000
ask 1
add 0.0 1
ask 3
remove 1
fix 2 5.0
ask 2
```

Trip mein ek hi number ho to `A` aur `b` seedhe numbers hain. Wo 5 aur 12, phir 6 aur 12, phir 2 aur 0, phir 2 aur 5 hote hain. Har jawab `b / A` guna pooche gaye x hai, aur saath mein x squared ko `A` se divide karke.

## Samasya samjho

- Hatate waqt jo ghante ghatane hain wo theek kiye hue ghante hain.
- Strangeness kisi ghante par depend nahi karti, sirf rows par.
- Penalty $1 - x \cdot u$ ko 0 se upar rakhti hai, isliye hatane mein kabhi 0 se divide nahi hota.

> **Note:** Rounding ki galtiyan dheere dheere judti hain. Mahino chalne wale program mein kabhi kabhi poori list se dobara seekh lo.

## Hal tak pahuncho

### Example 1: phir ek hi number

`A` = 5, isliye inverse 0.2 hai. Trip x = 1 aati hai: u = 0.2, aur 0.2 - 0.04 / 1.2 = 0.1667, jo 1/6 hai. Wo jaati hai: u = 1/6, aur 1/6 + (1/36) / (5/6) = phir 0.2.

**Kyun ye example?** Yahan asli inverse saaf dikhta hai, isliye dono sign check ho jaate hain.

### Brute force

Har sawaal par saari trips se `A` banao aur solve karo. 900 numbers par ek solve mein lagbhag 500 million steps lagte hain, aur 280 sawaal ho sakte hain: 10^11 se zyada steps.

### Optimal

Naya inverse $A^{-1} - c \, u u^\top$ ke roop mein dhoondho, jahan $u = A^{-1} x$. $A + x x^\top$ se multiply karne par $I$ aana chahiye, aur isse $c = 1 / (1 + x \cdot u)$ milta hai. Hatana wahi hai, $-x x^\top$ ke saath. Har ek mein ek product aur ek outer product, yaani $d^2$ steps. Sawaal ka jawab $u \cdot b$ aur $u \cdot x$ hai.

## Code likho

Ek `LiveModel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d^2) for every event hai aur extra space O(d^2 + n d) hai.

Aam galti: Hatate waqt aage ka sign badalna par neeche wala nahi. Aana aur jaana ek doosre ko bilkul kaatna chahiye, aur ye ek achha test hai.

**Data mein thoda badle to model mein bhi thoda hi badlo.**
