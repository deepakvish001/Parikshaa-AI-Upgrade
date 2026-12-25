## Samasya

**Do values ke liye batao ki wo strictly equal hain, sirf loosely equal hain, ya barabar nahi.**

```text
Input   Output
3       same
5       loose
5       different
5
"5"
5
6
```

`5` aur `5` same hain. `5` aur `"5"` sirf loosely equal hain. `5` aur `6` alag hain.

## Samasya samjho

- `same` ke liye type bhi same chahiye aur value bhi.
- `loose` ka matlab hai ki barabar karne ke liye conversion laga.

> **Note:** dono tests ka order zaroori hai, kyunki strictly equal values par `==` bhi true hota hai.

## Hal tak pahuncho

### Example 1: gate par boolean

`true` ko `"1"` se compare karo. Type alag hain, to `===` false hai. `==` mein boolean number `1` banta hai; phir number aur string milte hain, to string bhi `1` ban jaati hai. Dono `1` hain, to jawab `loose` hai. Lekin `"true"` ho to string ki koi number value nahi hai aur jawab `different` hai.

**Kyun ye example?** isse dikhta hai ki `==` numbers ke raaste jaata hai, text ke nahi.

### Brute force

Har type ke jode ke liye conversion rules khud likh kar compare kar sakte ho. Ye lamba hai, aur ek bhoola hua joda, jaise `null` aur `0`, galat jawab deta hai.

### Optimal

JavaScript dono rules pehle se jaanta hai. Pehle `===` poochho aur true ho to `same` return karo. Warna `==` poochho aur true ho to `loose` do. Warna `different`. Asli programs mein `===` use karo, kyunki `==` ke conversion chaunkate hain: `""` barabar hai `0` ke, par `""` barabar nahi `" "` ke.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ye maan lena ki `==` dono ka text compare karta hai, ya ki `null == 0` true hai.

**`===` jaisa hai waisa compare karta hai; `==` pehle convert karta hai.**
