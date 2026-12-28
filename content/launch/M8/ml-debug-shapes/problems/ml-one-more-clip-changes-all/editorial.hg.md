## Samasya

**Scores se chances banane wala step theek karo taaki clip ka jawab sirf uske apne scores par tika ho.**

```text
Input     Output
1         0.50000000 0.50000000 -1
2 2 0.6   0.95257413 0.04742587 0
0 0
3 0
```

Clip 1 ke dono scores barabar hain, isliye 0.5 aur 0.5; clip 2 mein 3 ki badhat hai, jo 0.95257413 deti hai. Dono rows ka jod 1 hai.

## Samasya samjho

- Row ek clip hai aur column ek bhasha.
- Ek row ke chances ka jod 1 hona chahiye.
- Sabse achha chance bhi `bar` se kam ho to call -1 hai.

> **Note:** Output ki shape dono tarah sahi rehti hai, isliye kuch crash nahi hota. Symmetric table par to numbers bhi sahi aate hain, isliye test ke liye wo kharab chunaav hai.

## Hal tak pahuncho

### Example 1: do clips, do bhashayen

Scores 1, 0 aur 1, 0. Rows ke saath dono clips ko 0.73 aur 0.27 milta hai. Columns ke saath dono bhashaon ko barabar scores dikhte hain, to chaaron numbers 0.5 hain aur jaankari kho gayi.

**Kyun ye example?** Dono clips ek hi baat kehti hain, phir bhi galat disha us baat ko chhupa deti hai.

### Brute force

Loop mein har clip ko akele lo, exponential nikaalo aur uske apne sum se divide karo. Ye sahi hai aur clips mil hi nahi sakti.

### Optimal

Maximum aur sum dono mein `axis=1, keepdims=True` lagao. Rakha hua axis shape `(n, 1)` deta hai, isliye har row apne hi number se ghatti aur divide hoti hai.

## Code likho

Input padho, `name_language` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n c) hai aur extra space O(n c) hai.

Aam galti: Sirf sum ko ghumana. Column ka maximum har bhasha se alag number ghatata hai, aur isse clip ke andar ke chances badal jaate hain.

**Har softmax ke baad dekho ki table ki kaunsi side ka jod 1 hai.**
