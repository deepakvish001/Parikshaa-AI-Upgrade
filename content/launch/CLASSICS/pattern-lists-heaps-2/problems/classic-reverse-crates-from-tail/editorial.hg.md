## Samasya

**`k` nodes ke har poore group ko ulta karo, groups tail se gine jaate hain.**

```text
Input       Output
5 2         8 6 3 9 1
8 3 6 1 9
```

5 trolleys aur `k = 2` me ek trolley aage bachti hai. Jodiyan `3 6` aur `1 9`, `6 3` aur `9 1` ban jaati hain.

## Samasya samjho

- Sirf poore groups ulte hote hain.
- Bache hue `n mod k` nodes hamesha aage hote hain.
- `k`, `n` se bada ho to koi poora group nahi hai.

> **Note:** Head se ginne par chhota group tail par aata, aur chain alag banti.

## Hal tak pahuncho

### Example 1: saat nodes, teen-teen ke groups

`4 7 2 8 5 1 3` aur `k = 3` lo. 7 nodes hain, to 1 node aage rehta hai. Group `7 2 8`, `8 2 7` banta hai, aur `5 1 3`, `3 1 5`. Chain `4 8 2 7 3 1 5` hai.

**Kyun ye example?** Bacha hua hissa ek node ka hai, to head se groups banane par jawab bilkul alag aata.

### Brute force

Values ko array me daalo aur peeche se block ulte karo. Ye O(n) hai par O(n) extra memory leta hai aur koi link nahi badalta.

### Optimal

`n` pata ho to seemayein tay hain: `n mod k` nodes chhodo, phir har agle `k` nodes ek group hain. `before`, yaani group se pehle wala node, aur `tail`, yaani group ka pehla node, rakho. `tail` ke baad wala node nikaalo aur `before` ke theek baad lagao. Ye `k - 1` baar karo, phir `before` ko `tail` par le jao. Head se shuru hone wale group ko dummy node sambhaalta hai.

## Code likho

Input padho, `reverseFromTail` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-reverse-crates-from-ta-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: aage ke bache nodes ko bhi ulta karna, ya har group ke liye head se dobara chalna.

**Pehle gino; phir tail wale groups ek chhote skip ke baad aam groups ban jaate hain.**
