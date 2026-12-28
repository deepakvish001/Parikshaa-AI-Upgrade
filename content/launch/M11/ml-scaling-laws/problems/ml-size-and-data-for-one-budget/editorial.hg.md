## Samasya

**Ek tay training budget ko model size aur tokens mein aise baanto ki predicted loss sabse kam ho.**

```text
Input                            Output
1                                10.000000000 10.000000000 4.000000000 3.162277660
2 100000 0.5 100000 0.5 6e20 3   0.000000000 0.500000000 8.100000000
1e10 4e10 1e8
```

Dono hisson ka factor aur power ek hi hai, isliye size aur tokens barabar hone chahiye: das-das billion, aur floor 2 ke upar har hisse se loss ka ek unit.

## Samasya samjho

- Output ke logarithm driver leta hai; tum seedha size aur tokens return karo.
- `extra` ek hi budget ke do runs ki tulna hai, isliye bada model kam tokens padhta hai.
- Rounding chhod do to `extra` kabhi zero se neeche nahi jaata.

> **Note:** Floor $E$ loss badalta hai par best baantwara nahi, kyunki wo $N$ par depend nahi karta.

## Hal tak pahuncho

### Example 1: alag alag powers

A = 4, α = 1, B = 1, β = 0.5 aur C = 6 · 16 = 96 lo. Tab N^1.5 = (4 / 0.5) · 16^0.5 = 32, yaani N = 32^(2/3), lagbhag 10.08, aur D lagbhag 1.587. Size ka hissa 0.397 hai aur data ka 0.794: barabar nahi, ek doosre ka dugna hai, theek waise jaise β, α ka aadha hai.

**Kyun ye example?** Ye dikhata hai ki best jagah par loss ke do hisse barabar nahi hote; unki slopes hoti hain.

### Brute force

log N par slope ke sign se search karo, har budget ke liye 200 baar aadha karke. Kaam karta hai, par jawab budget par kaise depend karta hai ye chhup jaata hai.

### Optimal

D = C / (6N) rakhne par loss E + A·N^(−α) + B·(6/C)^β·N^β hai. Slope zero tab hoti hai jab α·A·N^(−α) = β·B·(6/C)^β·N^β, yaani N^(α+β) = (αA / βB)·(C/6)^β. log N mein loss do convex curves ka jod hai, isliye yahi ek minimum hai. Budget C^(β/(α+β)) ban kar aata hai, jisse `grow` turant milta hai. Baaki sizes ke liye C / (6M) ko niyam mein wapas rakho.

## Code likho

Input padho, `split_budget` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Dono hisson ko barabar kar dena. Ye sirf tab sahi hai jab α = β.

**Best baantwaare par aakhri flop dono taraf barabar madad karta hai.**
