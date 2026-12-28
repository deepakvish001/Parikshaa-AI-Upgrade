## Samasya

**Text ke aur `w` pairs ke har stretch ke alag green pairs gino, aur dekho kahan wo zaroorat se zyada hain.**

```text
Input         Output
1             4 3 1.299038 0 2.000000
6 3
3 5 1 7 3
4 2 6 2 6 1
```

Chaar alag pairs mein teen green, z 1.299 hai. Pehle stretch mein teen mein se teen pairs green hain aur z 2 hai.

## Samasya samjho

- `z` batata hai ki green ginti sachche writer ki ummeed se kitne standard deviations upar hai.
- `n` words mein `n - 1` pairs hote hain.
- Ek hi length ke do stretches ka `T` alag ho sakta hai.

> **Note:** Lambe text mein thodi si badhat ka `z` us chhote text se bada ho sakta hai jisme saare pairs green hon.

## Hal tak pahuncho

### Example 1: chhota text jisme ek phrase do baar hai

Words 1 2 1 2 3 lo aur rule `(x + 2y) mod 5 < 2`. Pair 1-2 se 0 aata hai, wo green hai; 2-1 se 4 aur 2-3 se 3. To `T` 3, `G` 1 aur z (1 - 1.2) / 0.849 = -0.236 hai. 0 se shuru 3 pairs ke stretch mein 1-2 do baar hai: `T` 2, `G` 1 aur z 0.289. 1 se shuru wale mein teeno alag pairs hain: -0.236.

**Kyun ye example?** 1-2 ko do baar ginne par 3 mein se 2 green aate aur z 0.943 hota, ek jhootha alarm.

### Brute force

Har stretch ke liye ek set banao. 80,000 words aur `w` 40,000 par ye 1.6 billion pairs hain.

### Optimal

Har pair ko ek number ki tarah likho aur stable sort karo; barabar padosi usi pair ki pichhli jagah dete hain. Jagah `i` us purani jagah ke baad wale starts ke liye apni tarah ki pehli hai, `i - w + 1` se `i` tak. Ye ek range hai, isliye shuru mein 1 jodo aur ant ke baad 1 ghatao. Running sum saare starts ka `T` deta hai, aur sirf green jagahon se `G` milta hai.

## Code likho

Input padho, `green_check` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Pehle poore text se dohraye pairs hata dena. Tab stretch un pairs ko kho deta hai jo uske andar naye hain.

**Sawaal ko palto: stretch mein kaunse pairs hain ye nahi, balki pair kaunse stretches ke liye gina jaata hai.**
