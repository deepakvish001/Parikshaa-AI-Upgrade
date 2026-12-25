## Samasya

**Har mehmaan ke liye baaki sab ko bithaane ke tareeke gino.**

```text
Input     Output
4         12 6 2 2
1 2 4 4
```

Limits 1, 2, 4, 4 hain. Limit 1 wale mehmaan ke bina baaki ke paas 2, phir 4 - 1 = 3, phir 4 - 2 = 2 khaali chairs hain, to 12 tareeke. Baaki teen cases 6, 2 aur 2 dete hain.

## Samasya samjho

- `a[i]` wo sabse bada chair number hai jo mehmaan `i` maanta hai.
- Har ginti me theek ek mehmaan gayab hai.
- Mehmaan alag log hain, to do chairs badalna naya tareeka hai.

> **Note:** Kisi mehmaan ke liye ginti 0 ho sakti hai aur doosre ke liye nahi.

## Hal tak pahuncho

### Example 1: limits 2, 2, 3 wale teen mehmaan

Sab hon to choices 2, 1, 1 hain. Pehle mehmaan ke bina limits 2 aur 3 bachti hain: 2 choices, phir 2, to 4 tareeke. Aakhri ke bina limits 2 aur 2 se 2 tareeke.

**Kyun ye example?** Isse dikhta hai ki gayab mehmaan ke baad walon ko ek chair zyada milti hai.

### Brute force

Har mehmaan ki har chair aazmana exponential hai. Har mehmaan ko hatakar, sort karke guna karna bhi 70000 mehmaanon me karib 5 billion steps hai.

### Optimal

Sabse chhoti limit se bithao. Pehle li gayi saari chairs agle mehmaan ki range ke andar hain, to place `p` (0 se) wale ke paas `a - p` choices hain, negative ho to 0. Place `j` wale ko hatao. Usse pehle wale `a - p` hi rakhte hain. Baad wale ek place upar aate hain aur `a - p + 1` paate hain. Naye factors ke suffix products banao, phir purane factors ke prefix product ke saath aage chalo.

## Code likho

Input padho, `countWithout` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pandal-chairs-one-guest-stays-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: poore product ko ek factor se divide karna. Baad ke factors bhi badalte hain, aur factor 0 bhi ho sakta hai.

**Sorted product se ek cheez hate to sirf uske peeche wali jagah khisakti hai.**
