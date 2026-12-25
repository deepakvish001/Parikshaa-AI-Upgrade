## Samasya

**Har stretch me middle value M se k guna D ke andar wali values rakho aur unka count aur sum batao.**

```text
Input               Output
6 2                 4 46
10 12 11 50 13 49   2 99
1 5 3
4 6 2
```

Pehli request me middle value 12 hai aur aadhi values usse 1 ke andar hain, to door wali 50 hat jaati hai.

## Samasya samjho

- `M` stretch ki h-th smallest hai, `h = ⌈c / 2⌉`.
- `D` wo sabse chhoti doori hai jiske andar `M` ke paas kam se kam `h` values hon.
- Rakhi jaane wali values ek hi value range hain, `[M - kD, M + kD]`.

> **Note:** Dooriyan kahin store nahi hoti. Unhe sorted order se hi padhna padta hai.

## Hal tak pahuncho

### Example 1: ek paas wala joda aur ek door ki value

2, 10, 11 aur k = 2 lo. Yahan h = 2 aur M = 10. Do sorted padosiyon ke blocks hain (2, 10) jiski pahunch 8 hai, aur (10, 11) jiski 1. To D = 1, aur 8 se 12 tak ki values rehti hain: do exposures, sum 21.

**Kyun ye example?** Isse dikhta hai ki D, M wale h padosiyon ke saare blocks me sabse accha hai.

### Brute force

Har stretch sort karo aur phir uski dooriyan. 70000 exposures par 10000 requests me ye billion se zyada steps hain.

### Optimal

Sorted values par persistent segment tree banao, har prefix ka ek version, jisme count aur sum ho. Do versions se kisi bhi stretch ka tree milta hai, to t-th smallest ek walk me aata hai. `M` ke sabse paas wali h values sorted order me kisi p se h padosi hain. p right jaate waqt left doori `M - s[p]` ghatti hai aur right doori `s[p+h-1] - M` badhti hai. Pehla p binary search karo jahan right wali kam se kam left jitni ho, aur p - 1 se compare karo. Aakhir me `[M - kD, M + kD]` ke count aur sum ke liye do walk karo.

## Code likho

Input padho, `clippedTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clean-average-of-noisy-exposur-run]]

Time complexity O((n + q log n) log n) hai aur extra space O(n log n) hai.

Aam galti: `k × D` ko 32 bits me nikalna. Ye das billion tak ja sakta hai.

**Median se dooriyan sorted order me ek block banati hain, to block dhundho, dooriyan nahi.**
