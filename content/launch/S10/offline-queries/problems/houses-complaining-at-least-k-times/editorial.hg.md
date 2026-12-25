## Samasya

**Register ke har hisse me kam se kam k complaints wale ghar gino.**

```text
Input       Output
5 2 2       2
7 9 7 9 4   1
1 5
2 4
```

Entries 1 se 5: 7, 9, 7, 9, 4, to ghar 7 aur 9 do tak pahunchte hain. Entries 2 se 4: 9, 7, 9, to sirf ghar 9.

## Samasya samjho

- `k` poore input ke liye fixed hai.
- Ek ghar kisi jawab me zyada se zyada 1 jodta hai.
- Print karne se pehle saare sawaal pata hain.

> **Note:** k = 1 par ye hisse me alag gharon ki ginti hai.

## Hal tak pahuncho

### Example 1: ek busy ghar

Register 5, 5, 8, 5 aur k = 2 lo. Entry 2 ke baad ghar 5 ka mark position 1 par hai. Entry 4 ke baad wo position 2 par chala jaata hai, aur position 1 ka mark hat jaata hai. Isliye hissa 3..4 ka jawab 0 aur 2..4 ka 1 hai.

**Kyun ye example?** Mark ko khiskana zaroori hai, warna purane marks ek ghar ko do baar ginte.

### Brute force

Har hissa shuru se gino: 30000 sawaal, har ek me 30000 entries tak.

### Optimal

Right end r fix karo. Ghar h, l..r me theek tab repeating hai jab r tak ki uski k-vi sabse nayi entry l ya uske baad ho. To har ghar ka ek mark usi entry par rakho. Nayi entry sirf apne ghar ka mark hilati hai. Fenwick tree l se r tak ke marks jodta hai. Sawaal r se sort karne par ye ek hi pass hai.

## Code likho

Input padho, `repeatHouses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:houses-complaining-at-least-k-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: har k-vi entry par mark chhod dena, to zyada entries wala ghar baar baar gina jaata hai.

**"l..r me kam se kam k copies" ko "ek khaas copy l ya uske baad hai" bana do.**
