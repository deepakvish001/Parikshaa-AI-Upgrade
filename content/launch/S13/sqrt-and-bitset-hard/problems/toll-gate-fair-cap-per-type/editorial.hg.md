## Samasya

**Har plan ke liye wo sabse bada cap batao jisme total `k` tak rahe, aur wo total bhi.**

```text
Input         Output
6 4           1 3
2 5 2 5 2 4   1 2
1 6 4         2 4
2 5 3         1 3
1 5 4
2 6 3
```

Plan 1 me ginti 3, 2 aur 1 hai. Cap 1, 2 aur 3 par 3, 5 aur 6 vehicles nikalte hain. Jagah 4 ki hai, to cap 1 hai.

## Samasya samjho

- Ek type ke `min(f, c)` vehicles nikalte hain.
- Kuch jagah khaali reh sakti hai; agla cap usse zyada maangta.
- Sab vehicles fit hon to cap sabse badi ginti hai.

> **Note:** Ek plan me cap sab types ke liye same hai, par plans ek doosre ko nahi chhute.

## Hal tak pahuncho

### Example 1: ek ek kadam

Ginti 4, 4 aur 1 ho, aur k = 6. Cap 1 par 3 vehicles nikalte hain. Cap 2 ke liye do types ke paas kam se kam 2 vehicles hain, to 2 aur, kul 5. Cap 3 ko phir 2 aur chahiye, kul 7, jo zyada hai. Jawab cap 2 aur 5 vehicles hai.

**Kyun ye example?** Cap ka har kadam utne vehicles jodta hai jitne types ke paas abhi vehicles bache hain.

### Brute force

Har plan shuru se gino: 36000 plans, har ek me 40000 tak vehicles, yaani ek billion se zyada steps.

### Optimal

`g(c)` un types ki ginti hai jinke kam se kam `c` vehicles hain. Cap `c` ka total `g(1) + ... + g(c)` hai. Jab koi type `f - 1` se `f` vehicles par jaata hai, to sirf `g(f)` badalta hai. Isliye plans ko `l` ke block se, phir `r` se sort karo, aur window ko ek ek kadam khiskao, har kadam O(1). Saath me 200 caps ke blocks par `g` ke sums rakho. Plan ke liye poore blocks kood jao jab tak fit hon, phir cap by cap chalo.

## Code likho

Input padho, `fairCaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toll-gate-fair-cap-per-type-run]]

Time complexity O(n · sqrt(q) + q · sqrt(n)) hai aur extra space O(n + q) hai.

Aam galti: bhool jaana ki kooda hua block sabse badi ginti se aage tak ja sakta hai.

**Moves bahut, sawaal kam: move ko O(1) banao aur sawaal ko O(sqrt n).**
