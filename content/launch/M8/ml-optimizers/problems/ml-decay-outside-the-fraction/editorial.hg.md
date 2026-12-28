## Samasya

**Wahi record kiye hue gradients ek baar chhota karna gradient ke andar rakh kar chalao aur ek baar bahar, aur dono ki tulna us run se karo jo kuch chhota nahi karta.**

```text
Input                Output
1                    1.9200000
1 1 1                1.8250000
0.1 0.9 0.99 1 0.5   0.0050000
2                    0.1000000
3
```

Inside mein extra 0.5 · 2 = 1 gradient 3 mein judta hai aur phir root se divide hota hai, isliye weight sirf 0.005 badalta hai. Outside seedha 0.1 · 0.5 · 2 = 0.1 le leta hai.

## Samasya samjho

- `pull` do aakhri weights ka farq hai aur negative ho sakta hai.
- Outside wale run ke averages wahi hain jo bina chhota kiye wale run ke hain.
- Inside wale run ko apne averages chahiye, kyunki uska gradient uske apne weights par tika hai.

> **Note:** Saade gradient descent mein dono jagah se wahi weights milte hain. Farq sirf isliye aata hai ki ye step squares ke root se divide karta hai.

## Hal tak pahuncho

### Example 1: ek dheema aur ek tez weight

Do weights 2 par hain, rate 0.1, `lam` 0.5 aur `eps` 1. Dheeme wale ka gradient 0 hai: inside 0.1 · 1/2 = 0.05 leta hai. Tez wale ka gradient 99 hai: inside 0.1 · (100/101 - 99/100), lagbhag 0.00001 leta hai. Outside dono se 0.1 leta hai.

**Kyun ye example?** Isse dikhta hai ki inside mein tez gradient chhota karne ko lagbhag band kar deta hai.

### Brute force

Har run ko har weight ke liye akele chalao. 15 million weight steps aur teen runs par plain Python ko kai seconds lagte hain.

### Optimal

Runs ko `(3, d)` shape ke ek array ki rows mein rakho. Taakat ka ek column, inside ke liye `0, lam, 0` aur outside ke liye `0, 0, lam`, batata hai ki kaunsi row kahan chhoti hoti hai. Phir step poore array par ek hi formula hai, aur loop sirf steps par hai.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · d) hai aur extra space O(d) hai.

Aam galti: Pehle step lena aur phir hile hue weight ko chhota karna. Isse har step mein khud step bhi thoda chhota ho jaata hai.

**Jo fraction se guzarta hai wo gradient ke size se scale hota hai; jo bahar rehta hai wo nahi.**
