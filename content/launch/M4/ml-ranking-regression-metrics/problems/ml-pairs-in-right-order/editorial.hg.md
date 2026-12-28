## Samasya

**Same search aur alag grades wali rows ke saare pairs mein gino ki kitni baar behtar cycle ka score zyada hai.**

```text
Input            Output
2                4 1 5 0.900000
4                2 0 3 0.666667
8 8 8 8
2 0 1 1
70 40 60 70
5
7 7 7 3 3
1 3 2 0 0
30 50 20 10 20
```

Case 1 mein chhe row pairs mein se paanch ke grades alag hain; chaar right aur ek tied, isliye share 0.9 hai.

## Samasya samjho

- Sirf same search number compare hote hain, rows kahin bhi khadi hon.
- Barabar grades se pair nahi banta; barabar scores se tied pair banta hai.
- Ginti 2 billion ke paar jaati hai, 32 bits mein nahi samaati.

> **Note:** Share 0.5 to sikka uchhalne se bhi milta hai. Jo model har cycle ko same score de, use theek yahi milta hai.

## Hal tak pahuncho

### Example 1: ek search ki chaar rows

Grades 0, 1, 1, 2 aur scores 30, 10, 40, 20. Saare row pairs: 6, minus 1 barabar grade wala: 5. Koi tie nahi. Scores isi order mein padho: 30, 10 aur 20 se pehle hai, aur 40, 20 se pehle, isliye 3 wrong aur 2 right. Share 0.4 hai.

**Kyun ye example?** Wrong pairs aise dikhte hain ki bada number chhote se pehle khada hai.

### Brute force

Har do rows compare karo. 70,000 rows par ye lagbhag 2.4 billion comparisons hain.

### Optimal

c rows ke group mein c(c-1)/2 row pairs hote hain. Search ke groups minus search aur grade ke groups se saare pairs milte hain. Search aur score ke groups minus teeno mein barabar groups se ties milte hain. Ab search, grade, score se sort karo. Barabar grades ke scores tab badhte kram mein hain aur kuch wrong nahi jodte. Dugne hote sorted blocks jodo: right block ki value left block ki har badi value ke saath wrong pair mein hai. Score ke aage search number lagane se searches alag rehti hain.

## Code likho

Input padho, `pair_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: Sirf grade se sort karna. Tab barabar grade ki do rows bhi wrong pair lagti hain.

**Aasaan groups seedhe gino, baaki ginti sorting se karwao.**
