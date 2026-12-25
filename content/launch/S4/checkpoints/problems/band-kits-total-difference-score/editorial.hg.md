## Samasya

**Bands ki har jodi ke liye un instruments ke weights jodo jinhe jodi ka theek ek band bajata hai, aur sab ka sum do.**

```text
Input     Output
3 4       16
5 2 1 7
3 6 1
```

Instruments 0, 1 aur 2 har ek 2 jodiyon ko alag karte hain, to wo 10, 4 aur 2 jodte hain. Instrument 3 kuch nahi jodta. Kul 16.

## Samasya samjho

- `kit[i]` bits me likha instruments ka set hai.
- Do kits ka XOR theek un instruments ka set hai jo sirf ek ke paas hain.
- Har jodi ek hi baar gini jaati hai, kram matter nahi karta.

> **Note:** Jawab ek sum hai, to use kisi bhi kram me jod sakte hain, jaise ek baar me ek instrument.

## Hal tak pahuncho

### Example 1: chaar bands aur ek instrument

Bands ye hain: bajata hai, nahi, bajata hai, bajata hai. To c = 3 aur n = 4. Theek ek player wali jodiyan 3 · 1 = 3 hain. Weight 5 ho to jawab 15 hai.

**Kyun ye example?** Ek instrument ke saath chhe jodiyan haath se check ho sakti hain aur dikhta hai ki sirf teen alag hain.

### Brute force

Kits ki har jodi ka XOR karo aur set bits ke weights jodo. 100000 bands me karib 5 billion jodiyan hain.

### Optimal

Ek baar me ek instrument lo. Use bajane wale `c` bands gino. Jodi ko uska weight tabhi milta hai jab ek band `c` wale me ho aur doosra `n - c` wale me. To wo `w[b] · c · (n - c)` jodta hai. Saare instruments ka sum 64-bit number me rakho.

## Code likho

Input padho, `totalDifference` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:band-kits-total-difference-sco-run]]

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: `c` ya product ko 32-bit number me rakhna. 50000 · 50000 hi us limit se bahar hai.

**Jab jodi ka score alag-alag bits se banta ho, to har bit ke liye jodiyan gino.**
