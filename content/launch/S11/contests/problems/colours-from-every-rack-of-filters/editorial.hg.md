## Samasya

**Saare racks par ye jodo ki rack kitne alag XOR values de sakta hai.**

```text
Input     Output
4         23
3 5 0 0
```

Codes 3 aur 5 independent hain, to dono wale racks 4 rang dete hain; zeros kuch nahi jodte.

## Samasya samjho

- Rank `k` wala rack theek `2^k` rang deta hai.
- Khaali stack 0 deta hai, to sirf zeros wale rack ki variety 1 hai.
- Racks position se gine jaate hain, content se nahi.

> **Note:** Varieties seedhe jodne layak nahi, par ek hi right end wale racks ki rank kuch hi jagah badalti hai.

## Hal tak pahuncho

### Example 1: ek code jo do doosre codes se banta hai

4, 1, 5 lo. `r = 3` par basis naye vectors rakhta hai: filter 3 se 5 aur filter 2 se 1; filter 1 ki zaroorat nahi rehti. To 1 ya 2 se shuru hone wale racks ki rank 2 hai aur 3 se shuru wale ki 1.

**Kyun ye example?** Isme dikhta hai ki purana filter un naye filters se badal jaata hai jo wahi rang dete hain.

### Brute force

Har left end se naya basis banao. 70000 filters par ye karib 2.4 billion insertions hain.

### Optimal

`r` ko sweep karo. Har pivot par vector aur uski position rakho; naya vector jagah le leta hai aur purana aage reduce hota hai. Rack `[l, r]` ki rank un pivots ki ginti hai jinki position kam se kam `l` hai. Zyada se zyada 30 positions sort karo aur har gap ke liye `length × 2^rank` jodo.

## Code likho

Input padho, `totalColours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:colours-from-every-rack-of-fil-run]]

Time complexity O(n · 30 · log 30) hai aur extra space O(30) hai.

Aam galti: pivot par pehla mila vector hi rakhna, jo prefixes ke liye theek aur baad se shuru hone wale racks ke liye galat hai.

**Naye elements ko pasand karne wala basis saare left ends ek saath answer karta hai.**
