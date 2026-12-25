## Samasya

**Har number ke liye us entry ki pehli jagah aur length batao, codebook me pehle length aur phir dictionary order hai.**

```text
Input      Output
abac       1 2
4          3 2
4 5 3 10   4 1
           -1
```

`abac` me length 1 ki 3 entries, length 2 ki 3, length 3 ki 2 aur length 4 ki 1 hai. Entry 4 length 2 ki pehli hai.

## Samasya samjho

- Har alag block ek baar aata hai.
- Jawab block ka sabse chhota start hai, koi bhi start nahi.
- Numbers codebook se bahut bade ho sakte hain.

> **Note:** Numbers ko 64-bit me padho.

## Hal tak pahuncho

### Example 1: length se ginti

`aab` lo. Sorted suffix `aab`, `ab`, `b` hain aur LCP 0, 1, 0. `aab` lengths 1 se 3 ke liye naya hai, `ab` length 2 ke liye, aur `b` length 1 ke liye. To ginti 2, 2, 1 hai. Number 4 length 2 ki doosri entry hai, yaani jagah 2 wala `ab`.

**Kyun ye example?** Isse dikhta hai ki har suffix lengths ki ek range cover karta hai.

### Brute force

Har entry likh do. 50000 letters ke message me ye copy karne ke liye bahut zyada letters hain.

### Optimal

Sorted jagah `p` wala suffix length `L` ka naya block tabhi deta hai jab `lcp[p] < L` ho aur suffix kam se kam `L` lamba ho. To wo `lcp[p] + 1` par on hota hai aur apni length ke baad off. Numbers sort karo aur `L` badhao. Active suffixes sorted order me is length ki entries hain. Fenwick tree chahiye wali chun leta hai. Same block se shuru hone wale suffix uske baad tab tak aate hain jab tak LCP kam se kam `L` rahe; ek sparse table wo end dhoondhti hai, aur doosri sabse chhota start deti hai.

## Code likho

Input padho, `lookUp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegraph-codebook-shortest-en-run]]

Time complexity O((n + q) log n + q log q) hai aur extra space O(n log n + q) hai.

Aam galti: chune hue suffix ka start lauta dena. Wo sirf dictionary order me pehla hai, message me sabse pehla nahi.

**Suffix lengths ki ek lagataar range ke liye naya hota hai.**
