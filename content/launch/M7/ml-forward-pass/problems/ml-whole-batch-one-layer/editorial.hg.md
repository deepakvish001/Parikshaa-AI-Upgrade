## Samasya

**Saari rows ko ek layer se guzaro: weighted sums, har neuron ka bias, phir ReLU.**

```text
Input      Output
2          2 2
2 3 2      0.000000 3.500000
1 2 0      4.000000 1.500000
0 -1 3     3
1 -1       0.500000 0.000000 0.000000
0 2
2 1
-2 0.5
0 2 3
2 -3
1 0 -1
1 -1 0.5
1.5 -4 0
```

Dibba 1 aur neuron 2 se 1 · (-1) + 2 · 2 + 0 · 1 + 0.5 = 3.5 aata hai. Neuron 1 -1 par rukta hai, jise ReLU 0 bana deta hai.

## Samasya samjho

- `X` ki ek row `W` ke ek column se milti hai; result usi row aur usi column par baithta hai.
- `b` mein har neuron ka ek number hai, isliye wahi `b` har row mein judta hai.
- Akele dibbe ka ek axis hai aur uske jawab ka bhi ek axis.

> **Note:** Asli networks batch par chalte hain kyunki ek bada matrix product bahut saare chhote products se kaafi tez hota hai.

## Hal tak pahuncho

### Example 1: ek dibba, do neurons

`x = (1, 4)`, neuron 1 ke weights (3, -1) aur bias 2: 3 - 4 + 2 = 1, isliye output 1. Neuron 2 ke weights (0, -1) aur bias 1: -4 + 1 = -3, isliye output 0.

**Kyun ye example?** Neuron 1 ka sum bias se pehle negative hai, isliye aakhri do steps ka kram farq daalta hai.

### Brute force

Teen loops: dibbe, neurons, naap. Result sahi hai, par plain Python har chhota product alag se karta hai aur bade batch par dheema hai.

### Optimal

`X @ W` mein row aur column ka har sum hota hai. `b` ki length columns jitni hai, isliye jodne par wo har row par lag jaata hai. `np.maximum(0.0, Z)` har number ko 0 se milata hai. Jab `X` ka ek hi axis ho to `@` bhi ek axis lautata hai, isliye wahi line akele dibbe par bhi chalti hai.

## Code likho

Input padho, `dense_relu` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d_in · d_out) hai aur extra space O(n · d_out) hai.

Aam galti: Bias jodne se pehle ReLU laga dena. Bias sum ka hissa hai, aur wahi tay karta hai ki neuron kitni jaldi jaagta hai.

**Multiply karo, bias jodo, phir modo: hamesha isi kram mein.**
