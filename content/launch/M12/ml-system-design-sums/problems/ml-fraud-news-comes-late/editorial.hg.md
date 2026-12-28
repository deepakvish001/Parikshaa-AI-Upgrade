## Samasya

**Haal ke dinon ka asli fraud rate nikalo jab kai reports abhi aayi hi nahi.**

```text
Input            Output
1                4.736842 1.578947 9.947368
4 3
2 3 3 2
1000 1000 2000
3 1 0
6 2 1
```

Seedhi ginti 4000 rides mein 9 kehti hai, 1000 par 2.25. Deri ko ginne par ye 4.74 hai.

## Samasya samjho

- `curve` running sum se har age par pata chala hissa deta hai, us din ko mila kar.
- Curve se purana din matlab sab kuch pata hai.
- Rate 1000 rides par hai, isliye rides ko 1000 se bhaag dete hain.

> **Note:** Is sudhaar ke bina dashboard har hafte fraud ko girta dikhata hai, aur reports aane par phir badhta hua.

## Hal tak pahuncho

### Example 1: do din, ek bilkul taaza

Aadhi reports usi din aati hain, baaki agle din. Kal 2000 rides aur 6 fraud, aaj 1000 rides aur 1. Rides 2 + 0.5 = 2.5 hazaar gini jaati hain. Rate 7 / 2.5 = 2.8 hai, aur aaj ka chhupa hissa 2.8 guna 0.5 = 1.4 fraud.

**Kyun ye example?** Isme jawab ke dono hisse dikhte hain: neeche chhota number aur chhupa hua baaki.

### Brute force

Sabse achha rate step by step dhoondo. Chalta hai, par har step saare din padhta hai, aur seedha jawab chhup jaata hai.

### Optimal

$h$ ko `rides` / 1000 guna pata chale hisse ka sum maano, aur $S$ saare dikhe fraud, to $L(p) = S \log p - p h$ plus ek constant. Dhalaan $p = S / h$ par zero hai. Wahan doosra derivative $-S / p^2$ hai, isliye spread $p / \sqrt{S} = \sqrt{S} / h$. Jo baaki hai wo $p$ guna wo rides jo abhi boli nahi.

## Code likho

Input padho, `true_fraud_rate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c + m) hai aur extra space O(c + m) hai.

Aam galti: Har din ko alag sudhaar kar mean lena. 2 percent pata chale din ki ek report tab 50 fraud ban jaati hai aur jawab par raaj karti hai.

**Ginti ko mat phulao; rides ko utna chhota karo jitni bol sakti thi.**
