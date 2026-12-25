## Samasya

**`JSON.stringify` uske saare ajeeb rules ke saath khud kaise likhoge?**

```text
Input                        Output
3 3                          {"runs":42,"list":[null,null,"at:2"]}
o 3 runs n42 out u list @1   [null,null,"at:2"]
a 3 x nan @2                 undefined
w
@0 @1 u
```

Sample 1 mein key `out` hat jaati hai kyunki value `undefined` hai, jabki array ke andar aisi value `null` banti.

## Samasya samjho

- `undefined` aur functions ke liye objects aur arrays ke rules alag hain.
- `toJSON` type check se pehle chalta hai aur key string mein paata hai.
- Cycle sirf khule raaste par dhoondi jaati hai.

> **Note:** "kuch mat likho" ke liye `undefined` return karne wala function caller ko skip ya `null` chunne deta hai.

## Hal tak pahuncho

### Example 1: `toJSON` wala player object

`[p]` lo jahan `p.toJSON` `"at:"` plus key deta hai. Array item 0 ko key `0` se likhta hai, to `toJSON` ko string `0` milti hai aur result `["at:0"]` hai. Akela diya jaaye to `p` ko khaali key milti hai aur `"at:"` print hota hai.

**Kyun ye example?** isse dikhta hai ki key is par nirbhar hai ki object kahan rakha hai.

### Brute force

Parents ke array ke saath recursion karo aur har object par usme dhoondo. Sahi hai par gehre data par dheema, aur hataana bhool jaana aasaan.

### Optimal

Ek function `write(key, v)`. Pehle `toJSON` ho to call karo. Phir null, string, number aur boolean ka jawab turant do, aur baaki non-objects ke liye `undefined`. Objects ke liye khule set mein ho to `TypeError` throw karo, add karo, bachche likho, aur delete karo. Arrays mein gayab tukde ki jagah `null`; objects mein property chhod do.

## Code likho

Input padho, `toText` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(size) hai aur extra space O(depth) hai.

Aam galti: set mein add karna par kabhi delete na karna, jisse har shared object cycle lagta hai.

**toJSON ek baar lagao, phir type dekho, aur sirf khula raasta rakho.**
