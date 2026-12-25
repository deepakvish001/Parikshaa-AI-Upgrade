## Samasya

**Wo locker numbers gino jinpar theek k bayan jhoothe hain, aur unme sabse chhota batao.**

```text
Input    Output
10 4 1   4 1
1 3
2 8
3 5
3 5
```

`N = 10` aur `k = 1` me locker 1, 2, 9 aur 10 theek ek bayan todte hain. Locker 5 do bayan todta hai, kyunki wahi bayan do baar diya gaya hai.

## Samasya samjho

- Bayan `t x` hota hai: kam se kam `x`, zyada se zyada `x`, ya `x` nahi.
- `k` jhoothe bayanon ki theek ginti hai, koi upar ki limit nahi.
- Range bayanon ki ginti se bahut badi ho sakti hai.

> **Note:** Ek jaise bayan alag alag gine jaate hain, isliye ek locker ek saath do bayan tod sakta hai.

## Hal tak pahuncho

### Example 1: do bayan jo beech me jagah chhodte hain

`N = 7` lo, bayan "kam se kam 4" aur "6 nahi", aur `k = 0`. 4 se neeche pehla bayan jhootha hai. 4 se 5 tak kuch jhootha nahi. 6 par doosra jhootha hai. 7 par kuch jhootha nahi. Fit hone wale locker 4, 5 aur 7 hain, to output `3 4` hai.

**Kyun ye example?** Jawab alag alag blocks se banta hai, aur ek band number ek block ko do hisson me kaat deta hai.

### Brute force

Har locker try karo aur har bayan check karo. `N` 10^9 tak aur 60000 bayan par ye karib 6 · 10^13 checks hain.

### Optimal

Lockers par aage chalo. Jhoothe bayanon ki ginti tab tak same rehti hai jab tak aisi jagah na aaye jahan koi bayan badalta ho. "Kam se kam x" `x` par sach ho jaata hai. "Zyada se zyada x" `x + 1` par jhootha ho jaata hai. "x nahi" `x` par jhootha aur `x + 1` par phir sach hota hai. Shuru me har "kam se kam" wala bayan jhootha maano. Har badlav ko pair banao, position se sort karo, aur ek block ek baar dekho: ginti `k` ho to block ki lambai jodo aur uska start yaad rakho.

## Code likho

Input padho, `openLockers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:locker-number-with-k-liars-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: "zyada se zyada x" ko `x + 1` ki jagah `x` par badalna, jisse border par ek locker chala jaata hai.

**Jab range bahut badi ho par badlav kam hon, to badlavon ke beech ke blocks gino.**
