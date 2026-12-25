## Samasya

**Har nayi length x ke liye wo sabse jaldi minute batao jab tak use bina kisi purane lot ko late kiye poora kiya ja sake.**

```text
Input     Output
3 3       1 2 15
2 4 3
10 7 20
1 2 9
```

Cut-off order me purane lots ke spare time 3, 4 aur 11 hain. 9 minute ka lot sirf doosre lot ke peeche ja sakta hai, kyunki pehle do 9 minute nahi ruk sakte. Wo 4 + 2 + 9 = 15 par khatam hota hai.

## Samasya samjho

- Order team chunti hai, isliye purane lots tabhi safe hain jab cut-off order chalta hai.
- Wada ek finishing minute hai, lot ka cut-off nahi.
- Sawaal ek doosre par asar nahi karte.

> **Note:** Agar purane lots pehle hi fail hote hain to har jawab -1 hai.

## Hal tak pahuncho

### Example 1: ek gap jo baad me khulta hai

2 minute ke do purane lots lo jinke cut-off 4 aur 20 hain. Spare times 2 aur 16 hain. 2 minute ka naya lot pehle jaata hai aur 2 par khatam hota hai. 3 minute wala pehle ke aage nahi ruk sakta, to uske baad jaata hai aur 5 par khatam hota hai.

**Kyun ye example?** Isse dikhta hai ki naya lot bada hone par best jagah peeche khisakti hai.

### Brute force

Har sawaal ke liye har jagah try karke saare lots chalao. Ye q · n · n, yaani karib 2.7 · 10^13 steps hai.

### Optimal

Purane lots ko cut-off se sort karo; is order me lateness sabse kam hoti hai. `k` lots ke baad `x` length ka lot un `k` ko nahi chhedta aur baad wale sab ko `x` late karta hai. Ye tab allowed hai jab position `k` se aage ka sabse chhota spare time kam se kam `x` ho. Sabse jaldi finish sabse chhote aise `k` se milta hai. Suffix minima sirf right ki taraf badhte hain, to binary search se `k` milta hai, aur jawab pehle `k` lots ka time plus `x` hai.

## Code likho

Input padho, `promiseTimes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:promise-minute-for-walk-in-lot-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sirf agle lot ko check karna. Door peeche wale lot ke paas kam spare ho sakta hai.

**Kaam ka ek block ghusane wale har sawaal ka jawab ek suffix minimum deta hai.**
