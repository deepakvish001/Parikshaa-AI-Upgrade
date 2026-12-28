## Samasya

**Chhote classifier ki training theek karo jiska loss 0 se bahut upar atak jaata hai.**

```text
Input       Output
1           0.693147 0.313262
1 1 2 2 1   0.768941 -0.768941
1 0
0 0
```

Ek step ke baad scores 0.5 aur -0.5 hain, 1 ka farq, isliye loss 0.313262 hona chahiye. Mila hua program 0.578 batata hai, kyunki wo loss ke dekhne se pehle hi scores ko daba deta hai.

## Samasya samjho

- Loss us step se pehle likha jaata hai jo usse banta hai.
- `cross_entropy` softmax andar hi karta hai, bade scores ke liye safe tareeke se.
- Uska gradient usi matrix ka hai jo use di gayi.

> **Note:** Training phir bhi neeche hi jaati hai, isliye kuch toota nahi dikhta. Do nishaan hain: ek farsh jo sirf kinds ki ginti par depend karta hai, aur pakke par galat model ke liye bahut chhote gradients.

## Hal tak pahuncho

### Example 1: scores 20 aur 0

Kind 0 sahi hai. Chances 1 aur lagbhag 0 hain, isliye loss lagbhag 0 hona chahiye. Chances 1 aur 0 ko phir se softmax mein daalo: e / (e + 1) = 0.731, aur loss 0.313. Scores 2000 aur 0 bhi wahi 0.313 dete hain.

**Kyun ye example?** Badi badhat par loss chhota hona chahiye, aur yahan ho hi nahi sakta.

### Brute force

Steps, photos, kinds aur features par seedhe loops. 5,000 photos, 8 features, 10 kinds aur 100 steps par ye 40 million se zyada steps hain, Python mein dheeme.

### Optimal

Dekho ki har function kya maangta hai. `cross_entropy` ko scores chahiye, to use `Z` do. Uska gradient $p - \text{target}$, $n$ se divide hokar, tab `Z` ka hi gradient hai. Bahar wale softmax se wapas jaane wali line bhi hatni chahiye, aur `X.T @ G` se `W` ka gradient milta hai.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d · C) hai aur extra space O(n · C) hai.

Aam galti: Loss theek karna par gradient ki extra line rakh lena. Losses sahi shuru hote hain aur phir bahut dheere girte hain.

**Softmax ek hi baar, aur wo loss ke andar pehle se hai.**
