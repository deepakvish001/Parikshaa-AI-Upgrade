## Samasya

**Bias variance ke liye wo weight variance dhoondho jisme slope theek 1 ho, aur diye gaye network ke slope ka logarithm nikalo.**

```text
Input    Output
3        1.000000000 -0.693147181
0 0.5    1.000000000 0.000000000
0 1      1.000000000 -2.995732274
0 0.05
```

w = 0.5 aur bina bias ke har layer variance ko kam se kam aadha karti hai, isliye level 0 hai. 0 par tanh ka slope 1 hai, isliye factor 0.5 hai aur rate ln 0.5 = -0.693.

## Samasya samjho

- Slope gap ke square ke baare mein hai, isliye khud gap uske root se badalta hai.
- Rate diye gaye weight variance ka hai, edge nahi.
- `b = 0` aur `w` 1 se zara upar ho to level chhota hai par 0 nahi.

> **Note:** Yahi factor batata hai ki wapas jaate waqt gradient ki length ka square layer dar layer kaise badalta hai. Isiliye edge par bane networks bahut gehre hokar bhi train ho sakte hain.

## Hal tak pahuncho

### Example 1: haath se ek level ke peeche chalna

Level q = 1 chuno. Wahan do means lagbhag 0.3943 aur 0.4644 hain. Slope 1 ke liye w = 1 / 0.4644 = 2.153 chahiye. Level tab tikta hai jab b = 1 − 2.153 · 0.3943 = 0.151 ho. Yaani bias variance 0.151 ke liye edge 2.153 par hai.

**Kyun ye example?** Kuch dhoondhna nahi pada: ek level edge ka ek poora point deta hai.

### Brute force

w par aadha karo, aur har koshish ke andar level par aadha karo. Ye sahi hai, par har sawaal ko Z par hazaaron means chahiye.

### Optimal

Level wahan hai jahan w·E[tanh²] + b, q se milta hai. Baayan side neeche ki taraf mudta hai, isliye level se pehle q ke upar aur baad mein neeche hota hai, aur aadha karna use dhoondh leta hai, layers chahe kitni dheere tikti hon. Edge ke liye khud level ko unknown maano: wo w aur b seedhe deta hai, aur b uske saath badhta hai. Aadha karo jab tak b diya hua na ho. Smooth function guna bell curve ka sum barabar baareek grid lagbhag exact deti hai. Saare sawaal ek array mein karo.

## Code likho

Input padho, `find_edge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t · 60 · points) hai aur extra space O(t · points) hai.

Aam galti: Layers ko tay ginti mein dohrana. Bina bias ke edge ke paas level 1 bata layers ki ginti ki tarah doobta hai, isliye pachaas layers bahut kam hain.

**Jab do unknowns aapas mein bandhe hon, to usko dhoondho jo doosra muft mein de de.**
