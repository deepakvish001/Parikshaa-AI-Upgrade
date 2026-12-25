## Samasya

**Pole s se kam se kam w height wala k-va pole batao.**

```text
Input     Output
4 3       4
3 8 5 9   3
1 8 2     -1
3 4 1
3 9 2
```

w = 8 par sirf poles 2 aur 4 gine jaate hain, to k = 2 par pole 4. s = 3, w = 4 par pehla pole 3 hi hai. w = 9 par sirf ek pole hai.

## Samasya samjho

- `w` ke barabar height gini jaati hai.
- Walk me pole `s` shaamil hai.
- Jawab pole ka number hai, ginti nahi.

> **Note:** Alag w se badalta hai ki sawaal ke liye kaunse poles hain. Sawaalon ko w se sort karne par ye dikkat khatam.

## Hal tak pahuncho

### Example 1: ghatte w wale do sawaal

Heights 2, 7, 4, 7 lo. Pehle w = 7 wala sawaal: poles 2 aur 4 mark hote hain. s = 1, k = 2 par jawab 4. Phir w = 4: pole 3 bhi mark hota hai. s = 3, k = 2 par pole 3 se pehle sirf ek mark (pole 2) hai, to rank 1 + 2 = 3, aur teesra marked pole 4 hai.

**Kyun ye example?** Isse dikhta hai ki rank start ko kaise sambhalta hai, aur marks sirf judte hain.

### Brute force

Har sawaal par s se chalo: 900 million steps tak.

### Optimal

Sabse bade w se neeche answer karo. Har sawaal se pehle kam se kam w height wale saare poles Fenwick tree me mark karo. s se pehle ke marks gino, k jodo; yahi chahiye wale pole ki rank hai. Rank marks ki ginti se badi ho to -1. Warna sabse badi power of two se tree me neeche utro.

## Code likho

Input padho, `findPoles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-tall-enough-pole-ahead-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: poori line ka k-va mark dhoondhna aur s se pehle ke marks bhool jaana.

**"Position s se k-va" matlab "aage se rank (s se pehle ke marks) + k".**
