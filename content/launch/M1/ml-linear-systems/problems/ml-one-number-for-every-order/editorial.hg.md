## Samasya

**Orders ki cost nikalne wala program theek karo, taaki wo aakhri digits tak sahi ho aur 30000 orders mein tez ho.**

```text
Input     Output
1         400.000000
2 2 2     1050.000000
3 1
2 3
600 550
0 1 1 2
1 3 1 4
```

Item 0 ka ek piece 100 rupaye ka hai aur item 1 ka ek piece 150 ka. Isliye orders ki cost 100 + 300 = 400 aur 7 · 150 = 1050 hai.

## Samasya samjho

- Ghante kabhi nahi maange gaye; sirf cost maangi hai.
- `A` aur `c` wahi rehte hain, sirf orders badalte hain.
- Ek order mein item do baar aa sakta hai.

> **Note:** Neural network ki training isi chaal par tiki hai. Ek backward pass ek output par har input ka asar bata deta hai.

## Hal tak pahuncho

### Example 1: do tareekon wali workshop

Tareeka 0 ek ghante mein 2 stool banata hai, 60 rupaye mein. Tareeka 1 usme 1 stool aur 4 shelves banata hai, 150 mein. Ek stool 60 / 2 = 30 ka hua. Phir 4 shelves 150 - 30 = 120 ki, yaani har ek 30 ki. 5 stool aur 2 shelves ka order 150 + 60 = 210 ka hai.

**Kyun ye example?** Ghante nikale hi nahi, aur ab koi bhi doosra order ek chhota sum hai.

### Brute force

Har order ke liye ghante phir se nikalo. 150 items mein ye ek order ke dus lakh se zyada steps hain, aur 30000 orders intezaar mein hain.

### Optimal

Cost order ke saath usi hisaab se badhti hai, isliye har item ka ek daam hai. In daamon par tareeke j ka ek ghanta c_j ka hai. Ye `A` ke har column ki ek equation hai: transposed table ke saath ek baar solve karo. Phir har order bas daam guna ginti ka sum hai. Loop se pehle ek baar liya inverse bhi chalega; bas usme ek solve se zyada kaam hai.

## Code likho

Input padho, `order_costs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3 + k m) hai aur extra space O(n^2) hai.

Aam galti: Transpose ki jagah `A` se hi solve karna. Table symmetric ho to dono barabar aate hain, aur galti chhupi rehti hai.

**Poora jawab nikalne se pehle poochho ki usme se chahiye kya.**
