## Samasya

**Table ki rows aur columns aapas mein badlo aur batao ki result bilkul wahi table hai ya nahi.**

```text
Input   Output
1       different
2 3     4 2
4 0 1   0 5
2 5 3   1 3
```

Pehli row, 4 0 1, jawab mein pehla column hai. 2 rows ki table 3 rows wali ke barabar nahi ho sakti, isliye shabd `different` hai.

## Samasya samjho

- Palti hui table mein `k` rows aur `m` columns hain.
- `same` ke liye shape bhi wahi chahiye aur har cell ka number bhi wahi.
- Ek cell ki table hamesha `same` hai.

> **Note:** Jo table apne transpose ke barabar ho use symmetric kehte hain. Shehron ke beech ki doori ki table aisi hi hoti hai, kyunki jaane ka raasta utna hi lamba hai jitna aane ka.

## Hal tak pahuncho

### Example 1: do customers ki kitaab

Kitaab ki pehli row 1 2 hai aur doosri 3 4. 1 aur 4 apni jagah rehte hain, kyunki unka row aur column number barabar hai. 2 aur 3 jagah badalte hain. Palti hui rows 1 3 aur 2 4 hain, isliye shabd `different` hai.

**Kyun ye example?** Isse dikhta hai ki diagonal kabhi nahi hilta aur sirf uske aar paar ke jode maayne rakhte hain.

### Brute force

Do loops har cell ko row i, column j se row j, column i mein likhte hain. Do aur loops milaate hain. Ye sahi hai, par Python ek ek karke har cell par jaata hai.

### Optimal

`book.T` memory mein koi number hilaaye bina dono axes badal deta hai. `np.array_equal` pehle shapes milaata hai aur tabhi cells, isliye jo table square nahi hai us par wo error se nahi rukta.

## Code likho

Input padho, `turn_over` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m k) hai aur extra space O(m k) hai.

Aam galti: `reshape` lagana. Shape sahi aati hai, par numbers padhne ke kram mein hi rehte hain aur galat cells mein pahunchte hain. Doosra jaal hai ek akeli row par `book == book.T`: NumPy dono ko square tak phaila deta hai aur keh sakta hai ki wo barabar hain.

**Palatna har cell ka row aur column number badalta hai; sirf shape badalna ye nahi karta.**
