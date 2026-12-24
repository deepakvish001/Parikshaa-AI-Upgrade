## Samasya

**Sabse saste juden wale plans me se sabse kam private sadkon wala batao.**

```text
Input     Output
4 5       10 1
1 2 3 1
1 2 3 0
2 3 5 1
3 4 2 1
1 3 5 0
```

Private sadak 3-4, kharcha 2, gaon 4 tak ka akela sasta link hai. Kharche 3 par dono sadkein 1 aur 2 jodti hain, aur panchayat wali li jaati hai. Kharche 5 par panchayat wali sadak kaam poora karti hai.

## Samasya samjho

- Pehle kharcha, phir private ginti.
- Do gaon ke beech dono type ki sadkein ho sakti hain.
- Juda plan na ho to sirf `-1` print karo.

> **Note:** Ek rupaya mehngi panchayat sadak kabhi private sadak ko nahi haraati.

## Hal tak pahuncho

### Example 1: barabar kharche ka triangle

Sadkein lo: 1-2 kharcha 4 private, 2-3 kharcha 4 panchayat aur 1-3 kharcha 4 panchayat. Har plan 8 ka hai. Panchayat wali pehle dekhne par 2-3 aur 1-3 rakhi jaati hain, to private ginti 0.

**Kyun ye example?** Saare kharche barabar hain, isliye jawab sirf tie ke niyam se tay hota hai.

### Brute force

Gaon 1 se badhao, har baar saari sadkein dekh kar sabse chhota (kharcha, type) pair lo: O(n · m).

### Optimal

Normal greedy me same kharche wali sadkein kisi bhi kram me lo, total wahi rehta hai, kyunki wo wahi groups jodti hain. Badalta ye hai ki unme se kaunsi rakhi jaati hain. Zyada se zyada panchayat sadkein rakhne ke liye har kharche ke andar unhe pehle dekho. Isliye (kharcha, type) pair se sort karo aur disjoint set ke saath greedy chalao.

## Code likho

Input padho, `bestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-repair-fewest-private-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: pehle type se sort karna. Isse sasti private se pehle mehngi panchayat sadak li jaati hai aur total badh jaata hai.

**Doosri ichchha sort ki doosri key ban jaati hai.**
