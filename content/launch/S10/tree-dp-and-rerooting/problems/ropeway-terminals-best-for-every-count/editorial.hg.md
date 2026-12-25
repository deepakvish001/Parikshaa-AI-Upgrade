## Samasya

**Terminals ki har ginti ke liye tracks ki sabse badi total kamai nikaalo.**

```text
Input     Output
3         0 10 10 2
1 2 5 1
2 3 5 1
```

Teen gaon ki line me beech ka ek terminal dono tracks ko ek baar chhoota hai aur 10 kamata hai, aur do siron ke do terminal bhi.

## Samasya samjho

- Track sirf apne do siron ko dekhta hai.
- Ginti theek honi chahiye: terminal banana padega chahe kamai ghate.
- `k` 0 se chalta hai, to `n + 1` jawab hain.

> **Note:** Track ko sirf apne do sire chahiye, to parent ko child ke baare me ek hi baat jaanni hai: usme terminal hai ya nahi.

## Hal tak pahuncho

### Example 1: centre wala star

Ek centre aur do leaves lo, har track ek sire par 4 aur dono par 9 kamata hai. Ek terminal ho to centre 8 deta hai, leaf sirf 4. Do hon to centre aur ek leaf 9 + 4 = 13. Teeno par 18.

**Kyun ye example?** Isse dikhta hai ki centre ka faisla har leaf ki keemat badal deta hai.

### Brute force

Gaon ka har set aazmao aur har size ka sabse accha rakho. Ye `2^n` set hain, 2000 gaon ke liye bahut zyada.

### Optimal

Gaon 1 par root karo. Har gaon par subtree ke terminals ki ginti wale do array rakho: yahan terminal nahi, aur yahan terminal hai. Child jodne ke liye pehle child ke dono array aur track ki kamai ko parent ki har state ke liye ek array me mila do. Phir ginti ka har batwara aazma kar parent ke array se jodo. Dono loops sizes tak hi chalao. Tab gaon ka har joda sirf usi merge me gina jaata hai jahan unke subtrees milte hain, to kul kaam lagbhag `n²` hai.

## Code likho

Input padho, `terminalEarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeway-terminals-best-for-eve-run]]

Time complexity O(n^2) hai aur extra space O(n^2) at worst hai.

Aam galti: har merge me `n` tak loop chalana, jisse `n²` ka `n³` ho jaata hai.

**Tree knapsack O(n²) tabhi hai jab loops ab tak mile sizes par ruk jaayein.**
