## Samasya

**Log me theek `k` baar aane wale alag runs gino.**

```text
Input   Output
ababa   4
2
```

`ababa` me runs `b`, `ab`, `ba` aur `aba` do baar aate hain. `a` teen baar aata hai, to wo nahi ginte.

## Samasya samjho

- Run wahan aata hai jahan koi suffix usse shuru hota hai.
- Overlap wale aane bhi ginte hain.
- Run kitni bhi baar aaye, ginti me ek hi baar aata hai.

> **Note:** Lambe log me `k = 1` ho to jawab 5 billion ke paas hota hai. 64-bit integer lo.

## Hal tak pahuncho

### Example 1: ek run jo zyada baar aata hai

`abab` aur k 2 lo. Sorted suffix `ab`, `abab`, `b`, `bab` hain aur padosi LCP 2, 0, 1. Block `ab`, `abab` me 2 letters common hain aur agle suffix se kuch nahi, to wo 2 jodta hai: `a` aur `ab`. Beech wale block me 0 common hai. Block `b`, `bab` me 1 common hai aur wo 1 jodta hai. Jawab 3.

**Kyun ye example?** Isse dikhta hai ki ek block alag lengths ke kai runs ko dikha sakta hai.

### Brute force

Har length ke har run ko map me gino. 100000 letters par ye karib 10^14 letters copy karta hai.

### Optimal

Suffixes ke sorted order me ek run se shuru hone wale saare suffix saath saath hote hain. Isliye theek `k` baar aane wala run theek `k` suffixes ke block se milta hai. Block me `shared` letters common hain, yaani andar ka sabse chhota LCP. Jo run dono bahari LCP se lamba hai wo padosi tak nahi pahunchta. To block `shared - outside` runs deta hai jab ye positive ho. Sliding window minimum har block ka `shared` de deta hai.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:announcer-lines-heard-exactly-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bhool jaana ki `k = 1` me block ke andar koi LCP nahi hota. Wahan common length suffix ki length hai.

**Theek k ka matlab hai andar k padosi aur dono taraf aur koi nahi.**
