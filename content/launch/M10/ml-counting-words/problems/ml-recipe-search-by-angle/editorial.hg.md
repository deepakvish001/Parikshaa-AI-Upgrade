## Samasya

**Har sawaal ke liye wo recipes dhoondho jinki weight rows sabse zyada usi disha mein ishaara karti hain.**

```text
Input     Output
1         2 1.000000 1 0.707107
3 3 1 2
2 1 0
0 1 1
0 0 3
0 0 1
```

Sawaal sirf word 2 hai. Recipe 2 mein aur kuch nahi, isliye angle 0 aur match 1 hai; recipe 1 apna aadha hissa word 1 par lagati hai.

## Samasya samjho

- Rarity sirf recipes se aati hai; sawaal use udhaar leta hai.
- $\ln(1 + c)$ dheere badhta hai: dasvan "salt" pehle se kam batata hai.
- Zeros ki row ki koi disha nahi, isliye uska match 0 rakha jaata hai.

> **Note:** Rarity yahan kabhi 0 nahi hoti, kyonki $N + 1$ hamesha $n_w + 0.5$ se bada hai. Jo word har jagah hai use bas bahut chhota weight milta hai.

## Hal tak pahuncho

### Example 1: do weights

Unit question (0.6, 0.8) lo aur recipes (3, 4), (1, 0) aur (0, 2). Unki lambai 5, 1 aur 2 hai, isliye unit banne par wo (0.6, 0.8), (1, 0) aur (0, 1) hain. Matches hain 0.36 + 0.64 = 1, phir 0.6, phir 0.8. Kram hai 0, 2, 1.

**Kyun ye example?** Pehli recipe apni disha se jeetti hai, lambi hone se nahi.

### Brute force

Har sawaal aur recipe ke liye saare words par chalo aur teen sums banao. 1500 recipes, 100 sawaal aur 120 words par ye plain Python mein 18 million steps hain, har ek mein logs.

### Optimal

`recipes > 0` se gino ki har word kitni recipes mein hai, rarity ek baar banao, aur dono tables ko usse weight do. Har row ko uski lambai se divide karo, lambai 0 ho to uski jagah 1 lo. Phir ek matrix product mein saare matches hain. Negative round kiye matches ka stable sort barabar walon mein chhota number pehle rakhta hai.

## Code likho

Input padho, `search_book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(Q · N · V + Q · N log N) hai aur extra space O((N + Q) · V + Q · N) hai.

Aam galti: Sawaal mein rarity bhool jaana. Ek word wale sawaal phir bhi sahi aate hain, isliye chhote tests mein ye dikhta nahi.

**Kam milne wale words ko zyada weight do, har row ko lambai 1 do, aur search ek product ban jaata hai.**
