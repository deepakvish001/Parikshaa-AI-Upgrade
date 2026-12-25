## Samasya

**Sirf do shapes di hon to unke sum ki shape kya hogi, ya jodna naamumkin hai?**

```text
Input   Output
2       2 4 3
2 4 1   NO
2 1 3
2 2 3
2 2 4
```

Sample 1 mein pehli jodi `(4, 1)` aur `(1, 3)` hai: har jagah par ek 1 hai, to doosri size jeetti hai aur jawab `(4, 3)` hai. Doosri jodi 3 aur 4 par khatam hoti hai, isliye fail hoti hai.

## Samasya samjho

- Shapes apne right sire se milayi jaati hain.
- Size 1 doosri size tak phail jaati hai, chahe doosri size 0 hi ho.

> **Note:** arrays itne bade ho sakte hain ki ban na paayen, isliye sirf sizes par kaam karo.

## Hal tak pahuncho

### Example 1: teen axis wala aur do axis wala array

`(6, 1, 4)` aur `(5, 1)` lo. Doosri shape chhoti hai, to wo `(1, 5, 1)` ban jaati hai. Pehli jagah 6 aur 1 hai, to 6. Agli jagah 1 aur 5 hai, to 5. Aakhri jagah 4 aur 1 hai, to 4. Result `(6, 5, 4)` hai.

**Kyun ye example?** har jagah ka faisla alag hota hai, aur alignment tay karta hai ki kaunsi sizes milengi.

### Brute force

Aakhri size se pehli tak chalo, har shape se ek size nikalo aur khaali shape ke liye 1 lo. Ye pehle se tez hai, kyunki zyada se zyada 6 jagah hain.

### Optimal

Chhoti shape ke left par `1` jodo aur dono ko `int64` arrays mein rakho. Jagah tab theek hai jab `(x == y) | (x == 1) | (y == 1)` true ho, aur `np.all` saari jagah ek saath jaanchta hai. Phir `np.where(x == 1, y, x)` result ki sizes chunta hai. Unhe saade integers ke tuple mein wapas badlo.

## Code likho

Input padho, `result_shape` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * k) hai aur extra space O(k) hai.

Aam galti: dono sizes mein se badi le lena. Lagbhag har jagah chalta hai, par 1 aur 0 se 0 aana chahiye.

**Shapes ko right se milao, aur 1 ko saamne wali size ke liye jagah chhodne do.**
