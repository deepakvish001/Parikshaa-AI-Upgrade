## Samasya

**Cycles ranges par kaate jaate hain aur ek ek karke badle jaate hain. Ek range par saare `c_i + d` ka gcd batao.**

```text
Input         Output
4 4 6         2
26 98 56 26   30
3 1 4 0       15
1 1 2 86      48
3 1 4 4
2 3 41
3 1 3 4
3 3 3 7
```

4 second jodne par cut ke baad ke cycles 30, 90, 60 aur 30 hain, to ek ghadi har 30 second par tick kar sakti hai. Naya cycle 41, 45 ban jaata hai aur tick ko 15 tak le aata hai.

## Samasya samjho

- Extra seconds `d` sirf ek sawaal ke hain.
- Ek signal ke liye jawab `c + d` hai, jo 200000000 tak ho sakta hai.

> **Note:** Seedhe cycles ka gcd kisi aur `d` ke liye kaam nahi aata: 9 aur 14 ka gcd 1 hai, par 10 aur 15 ka gcd 5 hai.

## Hal tak pahuncho

### Example 1: ek block aur ek cut

Cycles 7, 13, 25, 40 lo. Sabse lamba 40 hai, doosra 25, aur 7, 13, 25 ke differences ka gcd 6 hai. 31 tak ka cut sirf 40 ko 31 karta hai. `d = 5` ke liye jawab gcd(36, 30, 6) = 6 hai. Haath se dekho: 12, 18, 30, 36.

**Kyun ye example?** Cut ne sabse lambe cycle wale teen differences badle, par rakhe hue me se ek bhi nahi.

### Brute force

Har sawaal ke liye range par gcd lo. Ye 500000 · 35000 = 17.5 billion steps hain.

### Optimal

Jo tick `a + d` aur `b + d` ko divide karta hai, wo `a − b` ko bhi divide karta hai. To ek cycle plus `d` aur differences ka gcd kaafi hain. Sabse lamba cycle bahut baar badalta hai, to use bahar rakho: sabse lamba, doosra sabse lamba, aur baaki ke differences ka gcd rakho. Tab doosre sabse lambe se upar ka cut bas ek assignment hai. Baaki cuts neeche jaakar groups milate hain, aur isi se unka kharcha nikalta hai. Do blocks jodte waqt dono rakhe hue gcd aur unki baaki values ke beech ke differences ka gcd lo. Agar ek block ka sabse lamba doosre ke sabse lambe se chhota hai, to wo bhi baaki values me hai.

## Code likho

Input padho, `commonTicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signal-tick-with-extra-seconds-run]]

Time complexity O((n + q log n) · (log n + log C)) amortized hai aur extra space O(n) hai.

Aam galti: do blocks jodte waqt dono sabse lambe cycles me se chhote wale ko bhool jaana.

**Jo value baar baar badalti hai, use us hisse se bahar rakho jise dobara banana mehnga hai.**
