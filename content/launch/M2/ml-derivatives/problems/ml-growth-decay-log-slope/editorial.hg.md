## Samasya

**Ek point par growth, log aur power terms ke slopes jodo.**

```text
Input            Output
2                10.077423
3 2.00           -2.000000
exp 3.00 0.50
log 4.00 5.00
pow 1.00 2.00
2 1.00
pow 5.00 0.00
log -2.00 3.00
```

x = 2 par growth term 3 guna 0.5 guna e deta hai, yaani 4.077423. Log 4 / 2 = 2 deta hai, aur x ka square 4 deta hai. Kul 10.077423.

## Samasya samjho

- Har term alag hai: uska slope nikaalo, phir jodo.
- `b` agar 0 ho, to `exp` aur `pow` dono akele number hain aur 0 jodte hain.
- `a` ya `b` mein minus sign slope ko neeche ki taraf kar sakta hai.

> **Note:** Machine learning ka zyada tar hissa inhi teen rules par chalta hai. Log likelihoods ke saath aata hai, growth curve softmax aur sigmoid ke saath, aur powers squared errors ke saath.

## Hal tak pahuncho

### Example 1: 1 par teen terms

$2e^{x} + 3\ln(7x) + 4x^{-2}$ ko x = 1 par lo. Growth term 2 guna 2.718282 = 5.436564 deta hai. Log 3 / 1 = 3 deta hai, aur 7 ka koi kaam nahi. Power 4 guna -2 = -8 deti hai. Slope 0.436564 hai.

**Kyun ye example?** Isme har kind ek baar hai, aur log ke andar ek number hai jo zaroori lagta hai par hai nahi.

### Brute force

Terms par chalo, kind se rule chuno aur total mein jodo. 20,000 terms par ek chakkar jaldi ho jaata hai, isliye ye bhi pass hota hai.

### Optimal

Kinds ki row ko ek word se compare karo to True aur False ki row milti hai. Usse sirf us kind ke `a` aur `b` chuno, aur unke saare slopes ek line mein nikaalo. Logs mein $\ln(bx) = \ln b + \ln x$ hai aur sirf $\ln x$ badalta hai, isliye bas `a` ka sum `x` se divide karna hai. Teeno results jodo.

## Code likho

Input padho, `slope_of_sum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: $\ln(bx)$ ka slope $1/(bx)$ likh dena. `b` se log ka curve bas poora upar ya neeche khisakta hai, aur curve khiskane se uska slope nahi badalta.

**Growth apna shape rakhta hai aur `b` se multiply hota hai, log se `x` ka ulta milta hai, power neeche aati hai aur ek kam hoti hai.**
