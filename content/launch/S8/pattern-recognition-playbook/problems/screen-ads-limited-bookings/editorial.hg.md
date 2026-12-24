## Samasya

**Zyada se zyada `k` requests chuno, beech me `g` minutes ka gap rakhkar, sabse zyada paisa kamao.**

```text
Input      Output
4 2 5      130
0 10 60
15 25 70
8 30 100
30 40 20
```

Requests 1 aur 2 gap ke saath fit hain aur 60 + 70 = 130 dete hain.

## Samasya samjho

- Ad pichhle ad ke theek `r + g` par shuru ho sakta hai.
- `k` se kam ads lena allowed hai.
- Same times wali do requests bhi alag requests hain.

> **Note:** Total 5 · 10^10 tak ja sakta hai.

## Hal tak pahuncho

### Example 1: ek lamba ad banaam do chhote

`k` = 2 aur `g` = 1 lo: (0 se 10, 15), (0 se 4, 10), (5 se 9, 10). Lamba ad akela 15 deta hai. Do chhote 20 dete hain, aur doosra theek 4 + 1 par shuru hota hai. To 20 jeet-ta hai, chahe lamba ad akele sabse zyada deta ho.

**Kyun ye example?** Isse dikhta hai ki sabse mehnga ad pehle lena safe nahi, aur gap ka niyam kinare par matter karta hai.

### Brute force

Zyada se zyada `k` requests ke har set ko aazmao aur gaps check karo. 20000 requests par ye kisi computer ke bas ki baat nahi.

### Optimal

Requests ko end se sort karo. Request `i` se pehle wahi aa sakti hain jinka end `l[i] - g` tak ho, yaani sorted list ke shuru ka ek block, to ek binary search uski lambai `before[i]` deta hai. Purani row me pehli `i` requests me zyada se zyada `c - 1` ads ka best paisa rakho. Tab `new[i + 1]` `new[i]` (chhodo) aur `old[before[i]] + p[i]` (lo) me se bada hai. Ye `k` rounds chalao. Har round ek pass hai, to sorting ke baad kharcha `n · k` hai.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:screen-ads-limited-bookings-run]]

Time complexity O(n log n + n · k) hai aur extra space O(n) hai.

Aam galti: `l - g` se strictly chhote end dhoondhna, jisse theek time par shuru hone wala ad mana ho jaata hai.

**End se sort karo, binary search se peeche jao, aur har extra pick ke liye ek row jodo.**
