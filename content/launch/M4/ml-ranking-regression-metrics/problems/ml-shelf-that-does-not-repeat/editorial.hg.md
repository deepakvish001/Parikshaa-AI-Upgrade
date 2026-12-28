## Samasya

**Har shopper ka page ek ek khilaune se bharo, relevance ko page ke khilaunon se likeness ke saamne tolkar, phir coverage aur variety naapo.**

```text
Input            Output
1                0 2
4 2 2 3 2        3 2
0.50             0.750000 0.700000
1 0
3 0
0 2
4 3
0 1 2
3 1 2
0.90 0.80 0.60
0.70 0.50 0.40
```

Shopper 1 ke liye khilauna 1, khilaune 2 se zyada relevant hai par khilaune 0 ki copy hai, isliye 0.5 kho deta hai aur jagah khilaune 2 ko milti hai.

## Samasya samjho

- `lam` 1 ke paas ho to relevance par bharosa, 0 ke paas ho to farq chahiye.
- Coverage saare pages ko ek saath dekhti hai, variety har page ke andar.
- Candidates kisi bhi order mein hain; tie toy number se tootti hai.

> **Note:** Coverage aur variety alag baat bol sakte hain: har shopper ko wahi mila-jula page mile, to dukaan ka zyada hissa kabhi dikhta hi nahi.

## Hal tak pahuncho

### Example 1: plane mein teen khilaune

Vectors (1, 0), (0, 1), (-1, 0), relevance 0.9, 0.8, 0.5, `lam` 0.5. Khilauna 0 pehle. Ab khilaune 1 ka 0.4 - 0 = 0.4 hai. Khilaune 2 ka 0.25 + 0.5 = 0.75, kyunki uski likeness -1 hai. Doosra khilauna 2 hai.

**Kyun ye example?** 0 se neeche ki likeness value badhati hai; use 0 par kaat dene se khilauna 1 chuna jaata.

### Brute force

Har step par har candidate ko saare chune hue khilaunon se dobara compare karo. 40,000 candidates aur 40 jagahon par ye lagbhag 27 million cosines hain.

### Optimal

Vectors ko length 1 ka banao, zero vectors ko waise hi chhodo, taaki likeness seedha dot product ho. Naya pick candidate ki sabse badi likeness ko sirf badha sakta hai, isliye naye khilaune se ek comparison kaafi hai. Saare shoppers ek saath step lete hain. Chune hue khilaunon ko minus infinity do.

## Code likho

Input padho, `fresh_shelves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S C k d) hai aur extra space O(S C d + m) hai.

Aam galti: Running maximum ko 0 se shuru karna. Pehla pick use set karta hai, usmein judta nahi.

**Pehla khilauna relevance chunti hai; uske baad har pick ko page ko jawab dena hota hai.**
