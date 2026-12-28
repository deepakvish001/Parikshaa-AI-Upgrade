## Samasya

**Har station ke liye nikalo ki mausam aur static ka kitna pata nahi: dono saath, akele, aur jab doosra pata ho.**

```text
Input   Output
1       1.750000000 1.000000000 1.298794941 0.750000000 0.451205059
2 2 3   1.811278124 0.811278124 1.000000000 1.000000000 0.811278124
2 1 1
0 0 4
1 1 0
3 3 0
```

Station 1 mein rain ke saath static hamesha ek hi hai, isliye sawaal sirf sookhe ghanton mein bachta hai; mausam static ko 1.30 bits se 0.75 par le aata hai.

## Samasya samjho

- Pehla axis station hai: har table apne total se bhaag hoti hai.
- Row ko jodne se (columns par) mausam ka share milta hai.
- Share 0 par 0 bits judte hain, isliye zeros ki poori rows gayab ho jaati hain.

> **Note:** $H(Y \mid X)$ kabhi $H(Y)$ se upar nahi jaata. Dono barabar tab hote hain jab mausam aur static ka aapas mein koi rishta na ho.

## Hal tak pahuncho

### Example 1: ek chhoti table

Rows 1 1 aur 0 2. Shares 1/4, 1/4, 1/2 hain, isliye joint entropy 1.5 bits hai. Dono rows ka share 1/2 hai: 1 bit. Bacha static 0.5 bits. Rows se: 0.5 x 1 + 0.5 x 0 = 0.5, wahi.

**Kyun ye example?** Isse ek hi number tak ke dono raaste dikhte hain.

### Brute force

Har table ko rows aur columns mein baanto aur har group ke andar ki entropy nikalo. Ye linear hai, par 100,000 cells par Python loop hai aur khaali groups sambhalne padte hain.

### Optimal

Ek helper axis ke saath entropy deta hai; wo share 0 ki jagah 1 rakhta hai, jiska logarithm 0 hai. Use seedhi ki hui tables, row sums aur column sums par lagao. Cell jaanna matlab uski row jaanna aur phir row mein uski jagah, isliye bits jud jaate hain. Bacha hua ghata kar pao.

## Code likho

Input padho, `five_entropies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s r c) hai aur extra space O(s r c) hai.

Aam galti: Rows ka average bina weight ke lena. Tab ek baar dikha mausam roz wale jitna ginta hai.

**Dono ke bits = pehle ke bits + doosre ke bache bits.**
