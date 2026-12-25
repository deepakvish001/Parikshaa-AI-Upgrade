## Samasya

**Wo words gino jo tape par nahi hain, jabki unke dono ek-chhote hisse tape par hain, aur unki lengths jodo.**

```text
Input   Output
abaa    4 11
```

Sirf `bb`, `aab`, `bab` aur `aaa` aise hain, kul length 11.

## Samasya samjho

- Tell-tale word `a + u + b` hai, jahan `a` aur `b` letters hain aur beech `u` khaali bhi ho sakta hai.
- `a + u` aur `u + b` tape par hone chahiye, `a + u + b` nahi.
- Har alag word ek baar gina jaata hai.

> **Note:** Kul length 2·10^9 paar kar sakti hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: ek chhota tape

`aba` lo. Letters `a` aur `b` hain. Khaali middle par `aa` aur `bb` gayab hain. Middle `a` par baayaan letter `b` hai aur daayaan `b`, aur `bab` gayab hai. Middle `b` par `aba` tape par hai. To 3 words, kul length 7.

**Kyun ye example?** Middle `a` ke baad ek hi letter hai, par wo tape ke end par bhi hai, aur usse bhi word banta hai.

### Brute force

Tape ke har block ko middle maano aur dono taraf 26 letters lagao. Blocks arbon me hain.

### Optimal

Middle `u` se word tabhi banta hai jab `a + u` tape par ho par uske baad `b` na aaye. To `u` kam se kam do tarah se aage jaana chahiye: do letters, ya ek letter aur tape ka end. Aise middles theek suffix array ke LCP intervals hain. Har interval ke liye us se pehle wale letters ka 26-bit mask rakho. Child `u + b` ka apna mask hota hai. Child `bits(full) - bits(child)` words deta hai, har ek ki length `|u| + 2`. LCP array par stack har interval ko ek baar dekhta hai. Khaali middle ke liye `full` tape ka har letter hai.

## Code likho

Input padho, `tellTaleWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:morse-clerk-tell-tale-slips-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf do alag agle letters wale middles rakhna. Tape ka end bhi ek rasta hai.

**Gayab words jinke dono sire maujood hain, suffixes ke branching points par milte hain.**
