## Samasya

**Har point ke liye nikalo ki wo neuron ki seema se kitni door hai, kis taraf hai, aur seema ka kaunsa point sabse paas hai.**

```text
Input          Output
2              2.000000 3.800000 -1.600000
3 2 -5.000     -1.000000 0.600000 0.800000
3.000 4.000    0.000000 1.000000 0.500000
5.000 0.000    0.000000 2.000000 -1.000000
0.000 0.000
1.000 0.500
1 2 3.000
0.000 0.000
2.000 -1.000
```

(0, 0) ka score −5 hai aur weights ki lambai 5, isliye distance −1 hai. (0.6, 0.8) ki disha mein lambai 1 ka ek kadam (0.6, 0.8) par pahunchta hai, jahan score 1.8 + 3.2 − 5 = 0 hai.

## Samasya samjho

- Sign taraf batata hai: plus khuli, minus band.
- Nearest point ka score hamesha 0 hota hai.
- `w` aur `b` ko 10 se multiply karne par score badalta hai par line nahi, isliye distances wahi rehte hain.

> **Note:** Score 20 akela kuch nahi batata. Chhote weights ke liye wo badi doori hai aur lambe weights ke liye chhoti.

## Hal tak pahuncho

### Example 1: ek chhota gate

Weights (0, 2), bias −6, point (4, 5). Score 4 hai, lambai 2, isliye distance 2 hai. (0, 1) ki disha mein 2 peeche jaane par (4, 3) milta hai.

**Kyun ye example?** Ye line height 3 par seedhi leti hui hai, isliye jawab chaukhane wale kaagaz par jaanch sakte ho.

### Brute force

Har point ke liye weights ki disha mein kadam `z / (w · w)` nikalo, chalo, aur raasta naapo. Kharch `n · d` hai.

### Optimal

Line ke saath chalne par score nahi badalta, isliye usse hatne ka sabse chhota raasta `w` ki disha mein hai. Us disha mein ek unit chalne par score `w` ki lambai jitna badhta hai. Isliye pehle `w` aur `b` ko us lambai se divide karo. Tab score hi signed distance hai, aur `X - far[:, None] * unit` saare points ko ek saath peeche le jaata hai.

## Code likho

Input padho, `line_distance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Distance guna khud `w` ghatana. `w` ki lambai 1 na ho to point line ke paar nikal jaata hai ya usse pehle ruk jaata hai.

**Score ko weights ki lambai se divide karo, wahi distance hai.**
