## Samasya

**Readings kaise gino jab `NaN` apne barabar ho aur dono zero alag rehne chahiye?**

```text
Input        Output
4            1 1 2 3
3 -2.5 3 3   2
```

`3` ki ginti 1, 2 aur 3 hoti hai, `-2.5` ki 1, aur do kinds hain.

## Samasya samjho

- `1` aur `1.0` jaise words ek hi number bante hain.
- Yahan `-0` apni alag reading hai.

> **Note:** `===` do jagah galat hai, `NaN` par aur zeros par.

## Hal tak pahuncho

### Example 1: zero ke paas wala freezer

`-0`, `0`, `-0` padho. Sirf `Map` teeno ko ek key mein daalta hai aur 1, 2, 3 deta hai. Minus zero ki key `"-0"` rakho to answers 1, 1, 2 hain aur do kinds hain.

**Kyun ye example?** ye do readings lagbhag har comparison ko barabar dikhti hain.

### Brute force

Alag readings ki list rakho aur `Object.is` se compare karo, jo dono khaas cases sahi karta hai. Par ye har reading par list chalata hai, jo hazaaron alag readings par slow hai.

### Optimal

`Map` keys ko SameValueZero rule se compare karta hai: ye `===` hi hai, bas `NaN` `NaN` se mil jaata hai. Isliye `NaN` ke liye kuch nahi karna. Zeros phir bhi ek key hain, to sirf minus zero ki key badlo: `Object.is(x, -0)` sirf usi par true hai, aur text `"-0"` kisi number key se takrata nahi. Ginti `get` aur `set` se karo.

## Code likho

Input padho, `makeLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(k) hai.

Aam galti: number ko string banana, kyunki `String(-0)` `"0"` hota hai.

**`Map` `NaN` sambhal leta hai, `-0` nahi.**
