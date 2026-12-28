## Samasya

**Border wali bimar rows dhoondho aur unke aur unki sabse paas wali bimar rows ke beech nayi rows rakho.**

```text
Input      Output
1          2 0 1
8 2 3 3    1.000000 0.000000
0 0 1      4.000000 0.000000
2 0 1      0.200000 0.000000
10 0 1
3 1 0
0 3 0
10 1 0
11 0 0
10 -2 0
0 1 0
50 25 10
```

Seeds row 0 aur 1 hain. Teesra draw wapas row 0 par aata hai, jiski sabse paas wali bimar row 1 hai, aur 10 percent raasta 0.2 hai.

## Samasya samjho

- Step 1 saari rows dekhta hai, step 2 sirf bimar rows.
- Row ki copies asli neighbours hain; sirf row khud chhodi jaati hai.
- Bimar rows kam hon to number `q`, `k` se chhota hota hai.

> **Note:** Jis bimar row ke saare neighbours healthy hain uska label shayad galat hai, isliye wo nayi rows nahi banati. Jo bimar rows ke beech andar hai, wo model ko kuch naya nahi sikhati.

## Hal tak pahuncho

### Example 1: ek line par paanch paudhe

Bimar rows 0 aur 6 par, healthy 1, 5 aur 9 par, `k` = 2. 0 wali row ke neighbours 1 aur 5 hain: saare healthy, seed nahi. 6 wali ke 5 aur 9: wo bhi seed nahi. Healthy paudha 5 se 20 par le jao: ab 0 ko 1 aur 6 dikhte hain, do mein se ek healthy hai, aur wo seed hai.

**Kyun ye example?** Ye dikhata hai ki ek paudha hatne se seed ban sakta hai.

### Brute force

Har bimar row aur har draw ke liye saari rows dobara sort karo. 500 bimar rows aur 10,000 rows par akela step 1 hi 5 million entries sort karta hai aur har distance Python mein nikaalta hai.

### Optimal

Ek table nikaalo, bimar rows ke saamne saari rows, $|a|^2 + |b|^2 - 2ab$ se; whole numbers ise exact rakhte hain. `distance * n + index` rakho, taaki koi do entries barabar na hon. Jahan row khud se milti hai wahan bahut badi value rakho. Partition har line ki `k` sabse chhoti deta hai. Usi table ke bimar columns sort karke partners milte hain. Phir seeds, partners aur gaps index arrays hain.

## Code likho

Input padho, `border_points` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r n d + r^2 log r) hai aur extra space O(r n) hai.

Aam galti: Distance se sort karke pehli jagah hata dena. Data mein row ki copy ho to wo jagah copy ki ho sakti hai, aur row khud ki neighbour bani rehti hai.

**Row ko uske index se hatao, 0 distance dekh kar kabhi nahi.**
