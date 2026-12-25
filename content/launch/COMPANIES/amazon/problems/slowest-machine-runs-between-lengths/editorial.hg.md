## Samasya

**Har us hisse ka minimum jodo jiski length lo se hi ke beech hai.**

```text
Input     Output
4 2 3     6
3 1 4 2
```

2 machines wale teen hisse hain aur 3 wale do. Unke minimum 1, 1, 2, 1, 1 hain, to sum 6 hai.

## Samasya samjho

- Hissa padosi machines ka lagataar tukda hai.
- Sirf `lo` se `hi` tak ki length ginti hai.
- Sum ke liye 64 bits chahiye.

> **Note:** Har hisse ka minimum dhoondhne ke bajay gino ki har machine kitni baar minimum hai.

## Hal tak pahuncho

### Example 1: ek dheemi machine, 2 start choices aur 3 end choices, length zyada se zyada 3

Left me a extra machine lo (0 ya 1) aur right me b (0, 1 ya 2). Length a + b + 1 hai. 6 jodiyon me sirf a = 1, b = 2 ki length 4 hai. To 5 hisse ginte hain.

**Kyun ye example?** Isse dikhta hai ki dono taraf ko alag alag kaatna kaafi nahi: dono milkar limit banate hain.

### Brute force

Har start ko ek ek machine badhao. 100000 machines me ye karib 5 billion hisse hain.

### Optimal

Badhta hua stack har machine ke liye wo L starts aur R ends deta hai jinme wo sabse dheemi hai; barabar speeds sirf ek taraf rokti hain. Hume a < L, b < R aur a + b < k wali jodiyan chahiye. a aur b par limit na ho to T(k) jodiyan hain, jahan T(m) = m(m+1)/2, ya m positive na ho to 0. Zyada bade a wali T(k-L) hatao, zyada bade b wali T(k-R) hatao, aur T(k-L-R) wapas jodo. Ise hi ke liye lagao aur lo - 1 ka ghatao.

## Code likho

Input padho, `totalSpeed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:slowest-machine-runs-between-l-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: L guna R lena, ya L aur R ko alag alag hi tak kaatna.

**Contribution ka matlab: har element ke liye wo hisse gino jinka faisla wo karta hai.**
