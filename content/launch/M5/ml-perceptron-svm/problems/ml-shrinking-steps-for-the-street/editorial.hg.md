## Samasya

**Chhote batches se street wala rule train karo, jisme steps chhote hote jaate hain aur weights zyada lambe nahi ho sakte.**

```text
Input          Output
1              0.222222222 0.666666667
2 1 3 1 0.25
1 1
-2 -1
0
1
0
```

Weight 4 hota hai, 2 par katta hai, phir 1, phir 2/3. 2/3 par pehli bus 1/3 deti hai aur doosri kuch nahi.

## Samasya samjho

- Jin rows ka margin 1 ya zyada hai wo dhakka nahi deti, par weights phir bhi sikudte hain.
- Margins sikudne se pehle wale weights se bante hain.
- Ant ki cost saari rows par hai, unpar bhi jo kisi batch mein nahi thi.

> **Note:** Step 1 par factor $1 - 1/t$ 0 hai, isliye shuru ke weights turant bhula diye jaate hain. `lam` chhota ho to pehle dhakke bahut bade hote hain, aur length ki limit use theek karti hai.

## Hal tak pahuncho

### Example 1: ek row, do steps

Row 1 hai, label 1, `lam` 0.5 hai, isliye limit 1.414 hai. Step 1: size 2, weight 2, 1.414 par katta hai. Step 2: margin 1.414, dhakka nahi, weight uska aadha, 0.707. Cost 0.125 + 0.293 = 0.418.

**Kyun ye example?** Isme kaatna bhi dikhta hai aur aisa step bhi jo sirf sikodta hai.

### Brute force

Steps, batch ki rows aur numbers par loops. Bade test mein lagbhag 5 million multiplication aur utne hi jod lagte hain. Plain Python ye kar leta hai, par NumPy kai guna tez hai.

### Optimal

Har row ko loop se pehle ek baar uske label se guna karo. Step mein `rows = signed[batch]` lo; dobara aaya index row ko dohrata hai. `rows @ w` saare margins deta hai, aur true false array guna `rows` sirf paas wali rows jodta hai. `lam * t * k` se bhaag do. Phir length dekho. Steps loop hi rahenge, kyunki har step pichhle ke weights se shuru hota hai.

## Code likho

Input padho, `train_with_shrinking_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · k · d + n · d) hai aur extra space O(n · d) hai.

Aam galti: Sirf paas wali rows par mean lena. Kam rows paas hon to dhakka halka hona chahiye; wo mean use phir tez kar deta hai.

**Dekho, sikodo, dhakka do, kaato: hamesha isi kram mein.**
