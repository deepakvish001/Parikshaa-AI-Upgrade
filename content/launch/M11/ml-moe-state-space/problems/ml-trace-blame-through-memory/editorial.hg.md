## Samasya

**Mitne wali memory ka loss nikaalo, aur rates, maps aur har ek step size ke liye uske exact derivatives.**

```text
Input   Output
1       1.000000
2 1     7.000000
1 2     6.000000
0 4     6.000000
1 2     2.000000 2.000000
0
1
1
```

States 1 aur 5 hain, errors 1 aur 1, loss 1. State 1 ki galti 2 hai, state 2 ki 1. Phir `b` ko 2 x 1 + 1 x 4 = 6 milta hai aur `c` ko 1 + 5 = 6.

## Samasya samjho

- `a`, `b` aur `c` har step par kaam karte hain, isliye unke derivatives poore text par jod hain.
- Step size ek hi baar kaam karta hai, par saari `N` jagahon par.
- Rate 0 par phi ka derivative $s^2 / 2$ hai, 0 nahi.

> **Note:** Ye chakkar backpropagation through time hai.

## Hal tak pahuncho

### Example 1: do steps jo memory aadhi karte hain

a = -0.6931, dono steps 1, isliye fading 0.5 aur phi 0.7213 hai. b = c = 1, x 1, 0 hai, chaahiye 0, 0. States 0.7213 aur 0.3607 hi errors bhi hain; loss 0.3252 hai. State 2 ki galti: 0.3607. State 1 ki galti: 0.7213 + 0.5 x 0.3607 = 0.9017. b ke liye: 0.9017 x 0.7213 = 0.6504, loss ka dugna, jaisa hona chahiye jab loss b ke square ke saath badhta hai.

**Kyun ye example?** Aakhri baat apne aap mein ek jaanch hai.

### Brute force

Har parameter se aane wale badlaav ko poore text mein le chalo. 20,000 step sizes par ye memory ki har jagah ke liye 400 million steps hain.

### Optimal

Aage: states rakho. Peeche: ant mein error guna `c` se shuru karo, aur har pehle wale step par uske agle step ka fading guna wahan mili galti jodo. Phir guna karo: `a` ke liye $s \exp(as) h_{t-1}$ plus $b x$ guna phi ka derivative, `b` ke liye phi guna x, step ke liye $\exp(as)(a h_{t-1} + b x)$. Chhote z par phi ka derivative uski series se aata hai.

## Code likho

Input padho, `trace_blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T N) hai aur extra space O(T N) hai.

Aam galti: Limit sirf theek 0 par lagana. Rate -0.000000001 par formula do lagbhag barabar numbers ghatakar z ke square se baantta hai, aur bas shor bachta hai.

**Galti ko ek baar peeche le chalo, phir har parameter apna hissa padh sakta hai.**
