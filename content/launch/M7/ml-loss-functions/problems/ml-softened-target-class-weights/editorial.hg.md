## Samasya

**Softened labels ke saath class-weighted loss nikaalo, aur wo sabse kam value bhi jo iski kabhi ho sakti hai.**

```text
Input            Output
2                0.831777 0.674802
1 2 0.20         1.098612 0.000000
1.00 3.00
0
0.00 0.00
2 3 0.00
2.00 1.00 5.00
0 2
0.00 0.00 0.00
4.00 4.00 4.00
```

Akele pot ka weighted target 0.9 aur 0.3 hai. Barabar chances ki cost 0.831777 hai, aur sabse achhe chances, 0.75 aur 0.25, ki cost bhi 0.674802 hai.

## Samasya samjho

- Soft hissa saare glazes ko milta hai, isliye label wale ke paas `1 - soft` se thoda zyada rehta hai.
- Weight glaze ka hota hai, aur yahan row ka har glaze hissa leta hai.
- Divisor mein sirf labels ke weights jaate hain.

> **Note:** Floor ke bina training log dhokha deta hai. 0.67 par ruka loss kharab lagta hai, lekin floor 0.67 ho to wo perfect hai.

## Hal tak pahuncho

### Example 1: do alag weights

k = 2, soft 0.5, label 1, weights 4 aur 1 lo. Target 0.25 aur 0.75 hai, isliye hisse 1 aur 0.75 hain aur unka sum 1.75. Sabse achhe chances 0.571 aur 0.429 hain: sabse achha guess label bhi nahi hai.

**Kyun ye example?** Isse dikhta hai ki weights sabse neeche wale point ko khiskate hain, isliye target khud sabse achha jawab nahi hai.

### Brute force

Pots aur glazes par loop chalao, har target banao aur terms jodo. Ye sahi hai, lekin plain Python mein 100,000 logits har training step par dheeme hain.

### Optimal

Har row ka sabse bada logit ghatao, phir chhota sa chance banaye bina log-chances lo. Table ko `soft / k` se bharo, labels par `1 - soft` jodo, aur weights se guna karke $a$ pao. Loss $-\sum a \log p$ hai. Floor ke liye $a = A \cdot r$ likho, jahan $r$ ka sum 1 hai. $-\sum r \log p$ wali cost $p = r$ par sabse kam hai, isliye pot ka floor $\sum a \log(A / a)$ hai.

## Code likho

Input padho, `softened_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · k) hai aur extra space O(n · k) hai.

Aam galti: Softened target ko hi sabse achhe chances maan lena. Ye tabhi sahi hai jab saare weights barabar hon.

**Tumhara likha target hi tay karta hai ki loss kitna neeche ja sakta hai.**
