## Samasya

**Length `m` ki windows me alag shapes gino aur sabse bade group ka size nikaalo.**

```text
Input           Output
7 3             2 3
5 8 5 2 9 2 7
```

Do shapes hain: ek badge dono siron par, aur teen alag badges.

## Samasya samjho

- Sirf ye maayne rakhta hai ki kaunsi positions barabar hain, badge number nahi.
- Shape barabar aur alag positions ka pattern hai.
- Windows overlap karti hain, to lagataar do me sirf do flights ka farq hai.

> **Note:** Ek window dobara likhne me `m` steps lagte hain. Goal hai encoding ko constant time me badalna.

## Hal tak pahuncho

### Example 1: ek slide

`4 6 4 6` lo aur `m = 3`. Pehli window `4 6 4` ki dooriyan `0 0 2` hain. Slide par badge 4 nikalta hai, to position 3 wali uski agli copy ki doori hat jaati hai. Nayi flight `6` pichhle `6` se 2 door hai. Doosri window `6 4 6` ki `0 0 2` hai, yaani same shape.

**Kyun ye example?** Isse slide ke dono badlaav ek saath dikhte hain.

### Brute force

Har window ko alag rename karo. `n = 100000` aur `m = 50000` par ye 2.5 billion steps hai.

### Optimal

Har badge ki jagah window ke andar uski pichhli flight tak ki doori likho, na ho to 0. Do windows ki lists tabhi barabar hain jab shapes barabar hon. Slide sirf nikalne wale pilot ki agli copy badalta hai aur nayi flight jodta hai. Value guna `B^position` ka sum do moduli me rakho, windows align karne ke liye `B^(n-l)` se guna karo, aur barabar keys gino.

## Code likho

Input padho, `countShapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roster-window-shape-count-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Bhool jaana ki nikalne wale pilot ki agli copy 0 honi chahiye.

**Renaming tak compare karna ho to naam nahi, dooriyan rakho.**
