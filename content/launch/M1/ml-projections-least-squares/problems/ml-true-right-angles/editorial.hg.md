## Samasya

**Rows ke wo pairs gino jinka dot product dono lambaiyon ke saamne lagbhag 0 hai.**

```text
Input          Output
2              1
3 2 0.01       3
3 0
0.01 5
2 2
4 3 0.01
1000 2000 0
-4000 2000 1
0 0 0
0 0 0.005
```

Case 1 mein sirf rows 1 aur 2 paas hoti hain, slip 0.03 / (3 · 5) = 0.002. Case 2 mein row 1, rows 2 aur 4 se bilkul right angle par hai, aur rows 2 aur 4 ki slip 0.005 / (4472 · 0.005) hai, yaani 0.0002.

## Samasya samjho

- Slip angle ke cosine ka size hai, isliye tez recording use nahi badalti.
- 180 degrees ke angle ka cosine -1 hai. Ye right angle se bahut door hai.
- Kuch bhi divide karne se pehle khamoshi ko alag kar diya jaata hai.

> **Note:** Naape hue numbers par computer lagbhag kabhi pura 0 nahi deta, isliye "kya ye 0 hai?" ka matlab hamesha "kya ye kisi cheez ke saamne chhota hai?" hota hai.

## Hal tak pahuncho

### Example 1: teen rows, slip 0.1

(10, 0), (0.5, 10) aur (3, 3) lo. Pehle pair ka dot product 5 hai aur lambai 10 aur 10.01, slip 0.05: paas. Pehli aur teesri se 30 / (10 · 4.24) = 0.71, aur doosri aur teesri se 31.5 / (10.01 · 4.24) = 0.74. Jawab 1 hai.

**Kyun ye example?** Paas hone wale pair ka dot product 5 hai, 0.1 se bahut upar, isliye faisla lambaiyan karti hain.

### Brute force

Har pair par jao aur teen sums jodo. 30 numbers wali 2,000 rows par plain Python mein ye 60 million steps hain.

### Optimal

Zeros wali rows hatao aur baaki har row ko uski lambai se divide karo. Is table ka apne transpose ke saath product saare cosines ek saath deta hai. Diagonal ke upar `tol` tak ke size wali entries gino, taaki har pair ek baar aaye.

## Code likho

Input padho, `quiet_pairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 · d) hai aur extra space O(n^2) hai.

Aam galti: Seedha dot product test karna. Tab dhun sirf tez bajane se jawab badal jaata hai.

**Chhota matlab lambaiyon ke saamne chhota.**
