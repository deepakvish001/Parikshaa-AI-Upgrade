## Samasya

**Sabse kam shuruaati paisa batao jisse ek ko chhodkar (zyada se zyada) saare saude ho jaayein.**

```text
Input   Output
3       4
10 -8
4 3
6 -1
```

Wo sauda (10, -8) cancel karti hai. Phir (4, +3) aur (6, -1) karti hai: 4 se shuru karna kaafi hai, aur koi doosra sauda cancel karne par zyada chahiye.

## Samasya samjho

- Sauda tabhi shuru hoga jab purse me `need` ho.
- Saude ke baad purse `gain` se badalta hai, aur kabhi zero se neeche nahi jaata.
- Zyada se zyada ek sauda cancel ho sakta hai.

> **Note:** Cancel karne se nuksaan kabhi nahi hota, kyunki aakhri sauda hatane se pehle ki koi zaroorat nahi badhti.

## Hal tak pahuncho

### Example 1: do nuksaan wala din

Saude (5, +2), (9, -7), (8, -1). Gain wala pehle. Nuksaan walon ka need + gain 2 aur 7 hai, to (8, -1) pehle aur (9, -7) baad me. Zarooratein 5, 8 - 2 = 6 aur 9 - 1 = 8 hain. Bina cancel 8. (9, -7) cancel karo: values 5 aur 6, to 6.

**Kyun ye example?** Isse dikhta hai ki sirf cancel wale saude ke baad ki values hilti hain.

### Brute force

Har cancel wala sauda aur har order aazmao. 30000 saudon ke orders gine nahi ja sakte, aur har cancellation ke liye ek sorted order dobara chalana bhi 90 crore steps hai.

### Optimal

Gain wale saude pehle karo, chhoti need pehle: har ek agle ko sirf aasaan karta hai. Uske baad nuksaan wale, bada `need + gain` pehle, kyunki do padosi badal kar dekho to jo zyada jagah chhodta hai wo pehle jaana chahiye. Sauda hatane se ye order nahi badalta. `wants[j]` = `need` minus saude `j` se pehle kamaya paisa. Pure din ka jawab inka max aur 0 hai. Sauda `j` ke bina usse pehle ki values waisi rehti hain aur baad wali `gain[j]` se badhti hain. Suffix maximum aur chalta prefix maximum har case O(1) me dete hain.

## Code likho

Input padho, `leastStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cancel-one-mandi-deal-start-mo-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sabse badi need ya sabse bade nuksaan wala sauda cancel karna. Maximum tay karne wala sauda koi aur ho sakta hai.

**Exchange rule se ek baar sort karo, phir prefix aur suffix maximum se har removal check karo.**
