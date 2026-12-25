## Samasya

**Line ke saare parts par jodo ki kitne patterns ke paas `k` me se kam se kam ek thikra hai.**

```text
Input         Output
6 2           20
4 1 2 1 3 3
```

Pattern 1 kul 9 parts me common hai, pattern 2 kul 3 me, pattern 3 kul 6 me aur pattern 4 kul 2 me. Milkar 20.

## Samasya samjho

- Ek part me kai patterns gine ja sakte hain: `k = 2` ke saath part 3 4 me do hain.
- Part aur pattern ka har pair ek baar gino. Isliye har pattern ko akela dekha ja sakta hai.
- Sum 32 bits se bada ho sakta hai.

> **Note:** Ek pattern ke liye uske thikre `k - 1` ke hain aur baaki sab `-1` ke. Pattern theek tab common hai jab part ka sum kam se kam 0 ho.

## Hal tak pahuncho

### Example 1: k = 3 ke saath ek chhoti line

5 7 7 8 lo aur pattern 5. Values 2, -1, -1, -1 hain. Pehle thikre se shuru hone wale parts ke sums 2, 1, 0, -1 hain, to unme se teen achhe hain. Kisi aur part me 5 nahi hai. Pattern 5 se 3 judta hai.

**Kyun ye example?** Isse dikhta hai ki ek thikra kitni door pahunchta hai: `k - 1` jagah.

### Brute force

Har part try karo. 100000 thikron ke liye 5 billion parts hain.

### Optimal

`c` thikron wale pattern ke paas kharch karne ko sirf `c(k - 1)` points hain. Isliye wo sirf apne thikron ke around ke hisson me common ho sakta hai, jinme kul karib `2kc` jagah hain. Saare patterns par ye O(nk) hai. Ye hisse ek pass right me aur ek left me chala kar dhoondho: naya thikra bache hue me `k - 1` jodta hai. Ek hisse ke andar har prefix sum ke liye pehle ke wo sums gino jo bade nahi hain. Ek table rakho ki har sum kitni baar aaya, aur sum ke saath chalo. Neeche ka step table ki ek entry hatata hai, upar ka step `k - 1` entries jodta hai.

## Code likho

Input padho, `commonKinds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-shard-in-every-k-run]]

Time complexity O(n·k) hai aur extra space O(n·k) hai.

Aam galti: har thikre ko akele `k - 1` jagah tak pahunchne dena. Ek hi pattern ke padosi milkar judte hain.

**Kam thikre matlab chhoti pahunch; har pattern ka kharch uske apne thikron se do.**
