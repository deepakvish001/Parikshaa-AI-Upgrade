## Samasya

**Har naye order ko uski gali ka average kharch do, jo kam orders hone par sheher ke average ki taraf kheencha gaya ho.**

```text
Input         Output
1             400.000000 225.000000 300.000000
3 3 2
12 12 7
100 200 600
7 12 99
```

Sheher ka average 300 hai. Gali 7 mein 600 ka ek order hai aur 300 ke do udhaar ke, isliye uska number 1200 / 3 = 400 hai.

## Samasya samjho

- $T$ saare orders par hai, isliye usmein bheed wali gali ka vazan shaant gali se zyada hai.
- `m` orders ki ginti hai: `m` = 2 ho to har gali sheher ke average ke do orders udhaar leti hai.
- Naye orders sirf numbers padhte hain; unhe kabhi badalte nahi.

> **Note:** 100 orders wali gali ko 2 ki kheench mehsoos hi nahi hoti, par ek order wali gali sheher se apni do tihai doori kho deti hai.

## Hal tak pahuncho

### Example 1: mandir ke paas ki do galiyan

Gali 1 mein 40, 50 aur 60 ke orders hain, gali 2 mein 250 ka ek. Sheher ka average 400 / 4 = 100 hai. m = 1 par gali 1 ko (150 + 100) / 4 = 62.5 aur gali 2 ko (250 + 100) / 2 = 175 milta hai.

**Kyun ye example?** Dono galiyon ke average ka average 150 hota, 100 nahi, isliye "average" ke do matlab aapas mein nahi milte.

### Brute force

Har naye order ke liye saare purane dekho. 30,000 purane aur 20,000 naye orders par ye 600 million steps hain.

### Optimal

Gali ki sirf count aur sum chahiye. `np.unique` aane wali lanes ko number deta hai, `np.bincount` weights ke saath rupaye jodta hai, aur ek line formula ko saari lanes par lagati hai. Phir `np.searchsorted` sorted list mein har nayi lane ki jagah dhoondhta hai; jahan wahan koi doosri lane ho, jawab $T$ hai.

## Code likho

Input padho, `lane_averages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: Wo aakhri jaanch chhod dena. Search hamesha ek jagah deta hai, isliye anjaan gali chupchaap padosi ka number le legi.

**Kam orders, kam bharosa: jo orders gali ke paas nahi hain unki jagah sheher bhar deta hai.**
