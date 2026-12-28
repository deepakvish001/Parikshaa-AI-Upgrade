## Samasya

**Har stall ke liye us depot ka row number dhoondho jiska squared distance sabse chhota hai.**

```text
Input   Output
1       0 1 0
3 2
0 0
5 1
2 0
1 0
4 0
```

Doosra stall depot 0 se 17 aur depot 1 se 2 door hai, dono squared, isliye wo depot 1 par jaata hai; baaki dono depot 0 ke paas hain.

## Samasya samjho

- Jawab row number hai jo 0 se gina jaata hai, distance nahi.
- Har stall ka ek jawab hai, stalls ke kram mein.
- Depots barabar paas hon to sabse chhota row number jeetta hai.

> **Note:** Square root lene se distances ka kram wahi rehta hai, isliye koi jawab nahi badalta. Usse sirf time lagta hai aur rounding aati hai, jo tie bigaad sakti hai.

## Hal tak pahuncho

### Example 1: ek stall, teen depots

Stall (4, 1) par hai aur depots (1, 1), (4, 5) aur (6, 2) par. Squared distances 9, 16 aur 5 hain. Sabse chhota 5 hai, isliye jawab 2 hai.

**Kyun ye example?** Teeno depots mein ek sirf x mein alag hai, ek sirf y mein aur ek dono mein, isliye sum ka har hissa kaam aata hai.

### Brute force

Har stall ke liye saare depots dekho aur ab tak ka sabse paas wala rakho. Ye n guna k chhote steps hain, limit par lagbhag 2 million, jo plain Python kar leta hai, bas dheere.

### Optimal

Wahi steps NumPy se ek saath karwao. Stalls ko shape `(n, 1, 2)` do aur depots ko `(1, k, 2)`; tab difference mein har jodi ki ek entry hoti hai. Square lekar aakhri axis par jodo, to `n` rows aur `k` columns ki table milti hai. Har row mein pehli sabse chhoti jagah hi jawab hai.

## Code likho

Input padho, `nearest_depot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Galat axis par dhoondhna. Usse har depot ke liye ek stall milta hai, aur `n` aur `k` barabar hon to shape bhi nahi batati.

**Saari jodiyon ki table banao, phir har row mein sabse chhoti jagah padho.**
