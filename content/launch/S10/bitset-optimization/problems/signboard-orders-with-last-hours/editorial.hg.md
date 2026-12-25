## Samasya

**Orders lo taaki painting ghante sabse zyada hon, har order apne last hour tak poora.**

```text
Input   Output
4       7
3 4
2 5
4 7
1 3
```

Last hour se sort karne par orders (1,3), (3,4), (2,5), (4,7) hain. 3 aur 4 ghante wale lene par kaam 3 aur 7 par khatam hota hai, dono time par.

## Samasya samjho

- Board ek hi baar me poora paint hota hai.
- Mana kiye order ka koi nuksaan nahi.
- Goal ghante hain, orders ki ginti nahi.

> **Note:** Chune hue set ke liye sabse pehle last hour wala kram safe hai, agar koi bhi kram safe ho.

## Hal tak pahuncho

### Example 1: ek order jise mana karna behtar hai

(3, 3), (4, 9) aur (5, 9) lo. Pehla lene par zyada se zyada 3 + 5 = 8 ghante. Use mana karne par 4 + 5 = 9 ghante, jo ghante 9 par khatam hote hain.

**Kyun ye example?** Last hour se pehle aane wala order hamesha lene layak nahi hota.

### Brute force

Saare subsets azmao aur har ek ko sorted kram me check karo. Ye 2^n kaam hai, aur ghanton par table 5 billion steps leti hai.

### Optimal

Last hour se sort karo. Ab tak ban sakne wale totals ka bitset rakho. t ghante ka order sirf d - t tak ke totals ko badha sakta hai, to bitset wahin kaato, t se shift karo aur wapas OR karo. Har order par karib 16000 word operations.

## Code likho

Input padho, `busiestHours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signboard-orders-with-last-hou-run]]

Time complexity O(n log n + n · D / 64), D is the largest d hai aur extra space O(D / 64) hai.

Aam galti: wo greedy jo time overflow hone par sabse lamba order phenk deta hai. Orders ki ginti sahi aati hai, ghante kam ho jaate hain.

**Deadline shift se pehle lagne wala mask hai.**
