## Samasya

**Diye gaye noise se codes banao, aur nikalo ki har photo ka mean loss uske means aur log variances ke saath kaise hilta hai.**

```text
Input     Output
1         2.000000
2 1 1 1   0.000000
1         0.000000
0         2.000000
1
-1
2
2
```

Do slopes 4 aur -4 mean ke liye kat jaate hain, par har ek apne hi sign wale noise se milta hai, isliye log variance ko phir bhi 2 milta hai.

## Samasya samjho

- Noise pixels ki tarah ek input hai; function ke andar kuch random nahi nikalta.
- Mean sirf draws par hai. Har photo ka apna gradient rehta hai.
- `logvar` variance ka logarithm hai, standard deviation ka nahi.

> **Note:** Network logarithm deta hai kyunki wahan koi bhi number chalega, jabki variance positive hona zaroori hai.

## Hal tak pahuncho

### Example 1: ek code number, ek draw

Maano mean 1 hai, log variance 2 log 3, kareeb 2.197, aur noise 2. Standard deviation 3 hai aur code 7. Maano 7 par loss ka slope 5 hai. Mean ka gradient 5 hai. Log variance ka gradient 5 guna 0.5 guna 3 guna 2, yaani 15 hai.

**Kyun ye example?** Spread 3 hai, isliye aadha, spread ya square root mein se kuch bhi chhoote to number alag aata hai.

### Brute force

Draws, photos aur code numbers par loop chalao aur har slope pixels ke sums se nikalo. Jawab sahi hai par `S * n * k * d` dheeme steps lagte hain.

### Optimal

Spread `exp(logvar / 2)` hai. Chain rule se, mean 1 hile to code 1 hilta hai, aur log variance 1 hile to code aadha spread guna noise ki dar se hilta hai. `loss_slope` ko saare draws ke liye ek baar bulao, multiply karo, aur axis 0 par average lo.

## Code likho

Input padho, `draw_and_send_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S * n * k * d) hai aur extra space O(S * n * (k + d)) hai.

Aam galti: Pehle slopes ka average lena aur phir average noise se multiply karna. Sample 1 mein isse 0 aata hai aur spread par khinchav chhup jaata hai.

**Paasa bahar phenko, to andar jo bachta hai uska slope hota hai.**
