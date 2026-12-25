## Samasya

**Kaunse functions alag alag lambai wali rows rakhte hain jinme har row zyada se zyada ek block ki maalik ho?**

```text
Input    Output
3 6      2 50 2
1 1 40   25
1 3 25   0 0 1
1 1 10   held 0
4 1
2 3
4 3
```

Row 1 aur 3 ko ek ek block milta hai. Row 1 mein 40 aur 10 hain, to lambai 2 aur sum 50. 25 pop hone par row 3 khali hoti hai aur block lauta deti hai.

## Samasya samjho

- Jis row ko kabhi wazan nahi mila wo kuch nahi pakadti.
- `sum` har push, pop aur clear ke saath badalna chahiye.
- Aakhri line 0 tabhi hoti hai jab rows aur table sab free hon.

> **Note:** table pehle free karoge to row ke pointers kho jaayenge, isliye rows pehle.

## Hal tak pahuncho

### Example 1: ek row ka khali hona

Do khet. Khet 2 mein 6 aur 4 push karo: ek block, sum 10. Pop: 4 nikla, sum 6. Phir pop: 6 nikla, row khali hai, to uska block free karo. Ab rows 0 blocks pakadti hain.

**Kyun ye example?** wo step dikhta hai jahan row ko memory chhodni hai.

### Brute force

Har push par theek row ki lambai ka block dobara banana har baar poori row copy karta hai; 100000 wazan wali ek row par arbon copies.

### Optimal

Table `xcalloc` se lo to har row khali shuru hoti hai. Push bharne par row do guni karta hai. Jo pop lambai 0 kar de wo clear jaisa kare: free, `NULL`, sizes 0. Farm free karne ke liye har row clear karo, phir table free karo.

## Code likho

Input padho, `farm_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + m) hai aur extra space O(total weights) hai.

Aam galti: bina free kiye lambai 0 kar dena, ya clear par sum reset karna bhoolna.

**Jagged array mein har row ki apni zindagi hai: wo alag banti, badhti aur free hoti hai.**
