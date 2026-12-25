## Samasya

**Saare `2^n` mixes me, khali mix samet, k-th sabse bada total batao.**

```text
Input    Output
3 4      2
3 -5 4
```

Best mix 3 aur 4 lekar 7 banata hai. Losses order me 0, 3, 4 aur 5 hain, to 4th value 7 - 5 = 2 hai.

## Samasya samjho

- Khali mix bhi asli mix hai, value 0 ke saath.
- Alag mixes ke barabar totals alag-alag gine jaate hain.
- Nuksaan wale stalls best mix me kabhi nahi liye jaate.

> **Note:** Nuksaan wala stall jodna aur faayde wala chhodna, dono ka kharcha uski absolute value hai.

## Hal tak pahuncho

### Example 1: ek faayda aur ek nuksaan

Profits 6 aur -1 lo. Best value 6 hai. Costs 1 aur 6 hain. Losses order me 0, 1, 6 aur 7 hain, to values 6, 5, 0 aur -1 hain. 3rd value 0 hai, jo khali mix hai.

**Kyun ye example?** Khali mix list ke beech me aata hai, aakhir me nahi.

### Brute force

Saare `2^n` sums banao aur sort karo. 100000 stalls ke saath ye kisi bhi computer ke bas ki baat nahi.

### Optimal

Positive profits ke sum se shuru karo. Ab sorted absolute values se k sabse chhote sums chahiye. Chunavon ko min-heap me rakho, har ek ke aakhri index `i` ke saath. Usse do banao: `i + 1` jodo, ya `i` ki jagah `i + 1` rakho. Har non-empty chunav ka theek ek parent hai aur bachcha kabhi chhota nahi, isliye pops order me aate hain. `k - 1` pops ke baad ruk jao. Interviewer aage pooch sakta hai ki seen wale set ki zaroorat kyon nahi.

## Code likho

Input padho, `kthLargestSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-kth-best-stall-mix-run]]

Time complexity O(n log n + k log k) hai aur extra space O(n + k) hai.

Aam galti: barabar totals hata dena, ya khali mix chhod dena.

**Signs ko cost banao, phir sabse sasta chunav pehle badhao.**
