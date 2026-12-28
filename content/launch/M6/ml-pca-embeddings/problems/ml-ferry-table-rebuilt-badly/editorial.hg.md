## Samasya

**Us program ko theek karo jo column averages aur k sabse mazboot patterns se table dobara banata hai.**

```text
Input         Output
1             24.000000 38.000000 40.000000 18.000000
3 4 1         20.000000 30.000000 40.000000 10.000000
26 37 40 18   16.000000 22.000000 40.000000 2.000000
16 32 40 10   1.581139
18 21 40 2
```

Ek pattern din 1 par averages 20, 30, 40, 10 ko 24, 38, 40, 18 bana deta hai. Doosra pattern, (2, -1, 0, 0) aur uske multiples, chhoot jaata hai aur 1.58 ka miss banata hai.

## Samasya samjho

- k = 0 par sirf averages bachte hain, isliye unhe sambhalna aur wapas jodna zaroori hai.
- `Vt` mein har pattern ki ek row aur har trip ka ek column hai.
- Miss passengers ki ginti par naapa jaata hai, averages wapas aane ke baad.

> **Note:** Square table galat axis ko chhupa deti hai, kyunki dono shapes mil jaati hain. 3 din aur 5 trips se test karo to galti turant dikhti hai.

## Hal tak pahuncho

### Example 1: do din aur do trips

Table (10, 4) aur (6, 8) hai. Averages 8 aur 6 hain, aur farq (2, -2) aur (-2, 2) hain. Ye 4 taakat wala ek hi pattern hai. k = 1 par dobara bani table bilkul sahi hai aur miss 0 hai.

**Kyun ye example?** Centring ke bina is table ke liye ek pattern kaafi nahi hota.

### Brute force

Saare dinon ko pairs mein compare karo aur axes ghumakar us chhoti table ke patterns nikalo. 200 dinon par plain Python loops har round mein lakhon steps lete hain.

### Optimal

Do galtiyan hain. Averages na kabhi hataye gaye na wapas jode gaye, aur `Vt[:, :k].T` wahan trips kaatta hai jahan patterns kaatne the. `mean(axis=0)` se centre karo, thin SVD lo, `Vt[:k]` use karo, aur ant mein mean jodo. `full_matrices=False` rehne do: 20,000 trips par poore `Vt` ko 3.2 GB chahiye.

## Code likho

Input padho, `rebuild` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d min(n, d)) hai aur extra space O(n d) hai.

Aam galti: Shape sahi hote hi ruk jaana. Program tab chalta hai, par uska pehla pattern averages par kharch ho jaata hai.

**Pehle averages hatao, patterns ko sahi axis par kaato, aur baad mein averages wapas jodo.**
