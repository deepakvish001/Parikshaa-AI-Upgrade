## Samasya

**Fraction ko `int` se dono taraf se guna kaise karein?**

```text
Input       Output
1           10/21 2/3 2/3 10/21
2 3 5 7 1
```

2/3 guna 5/7, 10/21 hai, aur `x * 1` aur `1 * x` dono phir 2/3 dete hain.

## Samasya samjho

- `Fraction(n, d)` pehle se reduce karta hai aur sign upar rakhta hai.
- `k` negative ya zero ho sakta hai.

> **Note:** compiler ke liye `x * k` aur `k * x` do alag calls hain.

## Hal tak pahuncho

### Example 1: left side par negative number

`x = 5/8` aur `k = -4` lo. `k * x` wo version call karta hai jismein `int` pehle hai, jo kaam `x * k` ko deta hai. Wo `Fraction(-20, 8)` banata hai, aur constructor use `-5/2` kar deta hai.

**Kyun ye example?** ismein left wala version aur reduce karna dono chahiye.

### Brute force

Jahan bhi `k` use ho wahan `Fraction(k, 1)` banao aur do fractions guna karo. Sahi hai, par har caller ko ye yaad rakhna padta hai.

### Optimal

C++ `operator*` ko dono taraf ke exact types se dhoondhta hai. Har jodi ke liye ek function likho. Mixed wale dono member nahi ho sakte, kyunki `k` object nahi hai. `x * k` ek baar likho aur `k * x` se use call karao, taaki dono kabhi alag answer na dein. Result nayi value hai, to value se return karo. `k * x * y` apne aap chalta hai: pehla product `Fraction` hai, jo phir `y` se guna hota hai.

## Code likho

Ek `Fraction` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * log d) hai aur extra space O(1) hai.

Aam galti: copy ka `num` badalna, jo constructor ko chhod deta hai aur `6/4` reh jaata hai.

**Jo sign dono taraf se chalna hai uske dono likho, aur ek se doosra call karao.**
