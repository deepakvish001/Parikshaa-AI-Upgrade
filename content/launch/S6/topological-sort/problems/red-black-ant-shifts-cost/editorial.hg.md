## Samasya

**Shifts ke rang aise chuno ki saare kamre sabse kam kharche me khud jaayein.**

```text
Input     Output
4 3 5 2   12
RBRB
1 2
2 3
4 3
```

Kamra 2 ko kamra 1 chahiye, aur kamra 3 ko kamre 2 aur 4. Laal, kaali, laal ka kharcha 5 + 2 + 5 = 12. Kaali se shuru karne par ek shift zyada lagti hai.

## Samasya samjho

- Shift apne rang ke kitne bhi kamre khodti hai.
- Pehle wale saare kamre khud jaayein to kamra usi shift me bhi khud sakta hai.
- `a` laal shift ka daam hai, `b` kaali ka.

> **Note:** Kharcha lagbhag 10^14 tak ja sakta hai, isliye 64-bit integer lo.

## Hal tak pahuncho

### Example 1: pehla rang maayne rakhta hai

Rang `R`, `B`, `B` wale kamre lo, rules `1 2` aur `3 1`. Kamra 3 kaala hai aur sabse pehle banega. Kaali, laal, kaali shifts 3, phir 1, phir 2 khodti hain. Laal se shuru karo to us pehli shift me kuch nahi khudta.

**Kyun ye example?** Jo shift kuch na khode wo bulayi hi nahi jaati, to doosre rang se shuru karne wala wahi plan hai. Uska paisa mat jodo.

### Brute force

Ek-ek kamre ke saare orders aazmao aur rang badalne par paisa do. Ye sirf lagbhag 20 kamron tak chalta hai.

### Optimal

Shift ke andar us rang ka ready kamra chhodne ka koi fayda nahi. To plan pehle rang se tay hai. Khudai do baar chalao, har rang ki alag ready list ke saath: current rang ki list khaali karo, free hue kamre apni list me daalo, phir rang badlo. Daam tabhi jodo jab list khaali nahi thi. Sasta total print karo.

## Code likho

Input padho, `cheapestShifts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:red-black-ant-shifts-cost-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: hamesha laal se, ya saste rang se shuru karna.

**Jab ek batch sab kuch le sakta ho, to asli choice sirf pehle batch ka rang hai.**
