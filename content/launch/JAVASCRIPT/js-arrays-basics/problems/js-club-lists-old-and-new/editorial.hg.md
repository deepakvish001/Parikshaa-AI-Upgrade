## Samasya

**Andar ki ek list mein jodo aur har purana register jaisa tha waisa kaise rahe?**

```text
Input           Output
2 3             anu bela
1 anu           chand
0               anu bela dia
add 0 1 bela
add 1 2 chand
add 2 1 dia
```

Har addition latest version par banti hai, to club 1 `anu` se teen names tak badhta hai aur club 2 ko ek milta hai.

## Samasya samjho

- Koi bhi purana version poocha ja sakta hai, aur kisi bhi purane version mein joda ja sakta hai.
- Jo club kisi ne nahi badla wo dono versions mein same dikhta hai.

> **Note:** spread sirf ek level copy karta hai.

## Hal tak pahuncho

### Example 1: ek register se do shaakhayein

Maan lo register `[["x"], ["y"]]` hai. `[...clubs]` naya bahar wala array hai jiske do items ab bhi wahi do lists hain. Naye ke index 1 par `[...clubs[1], "z"]` rakho. Naya register `[["x"], ["y", "z"]]` hai, aur purane ki doosri list mein ab bhi sirf `y` hai.

**Kyun ye example?** ek list badli gayi aur ek share rahi, aur purana register salamat hai.

### Brute force

Har naye version ke liye har list aur har name copy karo. Hamesha safe hai, par zaroorat se bahut zyada copy hota hai.

### Optimal

`[...clubs]` se naya bahar wala array banao. Phir index `c - 1` ko nayi array `[...clubs[c - 1], name]` do. Baaki andar ki lists ko koi kabhi nahi badalta, isliye unhe share karna theek hai.

## Code likho

Input padho, `join` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (t + members)) hai aur extra space O(q * (t + members)) hai.

Aam galti: sirf bahar wala array copy karke `next[c - 1].push(name)`; us list ko share karne wale har version mein name aa jaata hai.

**Jis level ko badlo, use copy karo.**
