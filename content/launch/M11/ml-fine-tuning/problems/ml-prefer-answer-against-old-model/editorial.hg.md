## Samasya

**Do models ki token log-probabilities se har pair ka ek loss aur ek push nikaalo.**

```text
Input               Output
1                   0.31326169
1 3 0.50            0.13447071
0 1 1
-9.00 -1.00 -2.00
-3.00 -1.50 -2.50
0 1 0
-9.00 -3.00 -5.00
-3.00 -2.00 -1.00
```

Gains 1 aur -1 hain, isliye h 2 hai. Beta 0.5 ke saath loss log(1 + exp(-1)) = 0.313262 aur push 0.134471 hai.

## Samasya samjho

- Sirf mask 1 wali jagah sum mein aati hain.
- Gain 0 se upar ho to new model ko ye jawaab old model se zyada pasand hai.
- Push batata hai ki pair abhi kitne zor se badlaav maang raha hai.

> **Note:** Bilkul shuru mein dono models same hain, isliye har h 0 hai, har loss log 2 aur har push beta ka aadha.

## Hal tak pahuncho

### Example 1: ulti taraf wala pair

Beta 1 lo. Chune hue jawaab ka gain -1 hai aur doosre ka 1. To h -2 hai, loss log(1 + exp(2)) = 2.126928, aur push 0.880797. Training ke baad h 2 ho sakta hai: tab push 0.119203 hai, aur is pair ko lagbhag chhod diya jaata hai.

**Kyun ye example?** Isse dikhta hai ki new model sahi taraf jaate jaate push kaise ghatta hai.

### Brute force

Har pair ke liye Python mein token dar token jodo. Steps utne hi hain, par har step NumPy ke andar se kahin mehenga hai.

### Optimal

Har difference ko uske mask se guna karo aur token axis par jodo: `n` gains ke do arrays. `z = beta * h` lo. Pair ka loss log(exp(0) + exp(-z)) hai. `h` par slope minus `beta` guna `-z` ka sigmoid hai; us sigmoid ka log minus log(exp(0) + exp(z)) hai. Dono `logaddexp` se surakshit hain.

## Code likho

Input padho, `push_of_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n L) hai aur extra space O(n L) hai.

Aam galti: Gain ko tokens ki ginti se divide karna. Jawaab ki probability tokens ka product hai, isliye uska log sum hota hai.

**Old model zero ka nishaan hai: sirf usse door hona ginti mein aata hai.**
