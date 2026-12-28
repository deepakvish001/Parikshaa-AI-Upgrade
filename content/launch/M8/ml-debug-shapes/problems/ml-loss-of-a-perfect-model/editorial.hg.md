## Samasya

**Loss ki report theek karo taaki har guess sirf apni mandi ke daam se mile.**

```text
Input      Output
1          0.00000000 0.00000000
3 1 10
1
2
3
2
12 14 16
```

Teeno guess bilkul teeno daam ke barabar hain, isliye loss aur sabse badi galti dono 0 hain.

## Samasya samjho

- `x @ w` mein `w` ki shape `(k, 1)` hai, to result `(n, 1)` shape ka column hai.
- `truth` flat hai, shape `(n,)`.
- Function ko theek `n` galtiyan banani hain, har mandi ki ek.

> **Note:** Koi error nahi aata, kyunki NumPy dono arrays ko `(n, n)` tak phaila deta hai. Us table ka mean bhi ek seedha saadha number hi dikhta hai.

## Hal tak pahuncho

### Example 1: do dukaanen

Guess 10 aur 20, daam 10 aur 20. Saare differences ki table 0, -10, 10, 0 hai. Uska mean square 200 / 4 = 50 hai, jabki har guess sahi hai. Flat arrays se differences 0 aur 0 hain.

**Kyun ye example?** Do rows mein poori table likhi ja sakti hai aur wo do jode dikh jaate hain jo hone hi nahi chahiye.

### Brute force

Mandiyon par loop chalao aur har guess ko apne daam se milao. Ye sahi hai, dheema sirf isliye ki loop Python chalata hai.

### Optimal

Guesses ko `reshape(-1)` se flat karo, ya truth ko column bana do. Phir ghatana row by row hota hai aur mean `n` se divide karta hai, `n` guna `n` se nahi.

## Code likho

Input padho, `price_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n) hai.

Aam galti: Sirf loss wali line theek karna. Sabse badi galti bhi usi difference se aati hai, isliye difference ko hi theek karna hai.

**Loss par bharosa karne se pehle difference ki shape print karo.**
