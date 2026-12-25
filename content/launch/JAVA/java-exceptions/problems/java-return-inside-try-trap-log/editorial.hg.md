## Samasya

**try, catch aur finally ek hi counter chheden to method kya wapas deta hai?**

```text
Input            Output
3                15 115 TF
10 1 0 0 5 100   error 13 TCF
4 2 2 0 1 3      5 5 TFA
0 0 0 0 2 2
```

Visit 1, 15 return karti hai jabki counter 115 par khatam hota hai, kyunki value `finally` se pehle copy ho gayi thi. Visit 2 mein error tabhi bahar jaati hai jab `finally` 3 jod chuka hota hai.

## Samasya samjho

- Return hui value aur aakhri counter alag ho sakte hain.
- Log mein `A` tabhi aata hai jab statement bina return ya exception ke khatam ho.

> **Note:** `c` tabhi matter karta hai jab try hissa throw kare.

## Hal tak pahuncho

### Example 1: catch mein return

3 se shuru, plan `2 1 0`, `a = 2`, `b = 10`. try hissa 5 banata hai aur throw karta hai. catch hissa 10 banata hai aur return karta hai, to 10 alag rakh liya jaata hai. finally hissa 20 banata hai. Usme return nahi, isliye caller ko 10 milta hai. Log `TCF` hai, aur `A` nahi hai.

**Kyun ye example?** jawab 10 aur counter 20 dikhate hain ki dono alag hain.

### Brute force

Do variables se simulate karo: ek ruki hui value aur ek ruki hui error. Har hissa inhe set kar sakta hai, `finally` badal sakta hai, aur ant mein inhe padha jaata hai. Sahi hai, par ye wahi banana hai jo Java pehle se karta hai.

### Optimal

`return` pehle apni value nikalta hai, phir `finally` chalata hai, phir bahar jaata hai. Throw hui exception bhi aisa hi karti hai. Isliye `finally` mein counter badalne se nikal chuki value nahi badalti. Par `finally` khud return kare, to naya return jeetta hai aur ruki hui value ya exception phenk di jaati hai. Asli statement likho aur ye niyam language ko nibhane do.

## Code likho

Input padho, `visit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: maan lena ki `finally` variable badalta hai to return hua number bhi badlega.

**finally hamesha chalta hai, aur return kare to aakhri baat usi ki hoti hai.**
