## Samasya

**Array ka ek hissa padhna kaise hai, aur use kaat kar nikalna kaise?**

```text
Input                  Output
4 3                    ravi meena
ravi meena sonu tara   sonu
look 1 2               ravi
take 3 1               meena tara
take 1 1
```

look pehle do names deta hai aur chaaron bane rehte hain. Pehla take teesra name hatata hai, aur doosra sabse aage wala.

## Samasya samjho

- `look` ko array bilkul nahi chhedna.
- `take` ko wahi array badalna hai jo use mila, kyunki program use dobara use karta hai.

> **Note:** `take` ke andar naya array bana kar wahin rakhne se bahar kuch nahi badalta.

## Hal tak pahuncho

### Example 1: ek chhoti line

Line `a b c d e` lo. `look(line, 2, 3)` matlab `line.slice(1, 4)`, jo `b c d` deta hai, aur line mein ab bhi paanch names hain. `take(line, 2, 3)` matlab `line.splice(1, 3)`, jo wahi `b c d` deta hai, par ab line `a e` hai.

**Kyun ye example?** dono calls same names return karti hain, aur sirf ek line ko badalti hai.

### Brute force

Line par chalo, har name ko `got` ya `rest` mein daalo, aur take ke liye `rest` ko wapas line mein copy karo. Chalta hai, par lamba hai aur galti aasaan.

### Optimal

`slice(pos - 1, pos - 1 + k)` start index se end index tak copy karta hai, end wala shamil nahi. `splice(pos - 1, k)` start aur count leta hai, un items ko usi array se hatata hai aur return karta hai. Array jaldi khatam ho to dono ko koi dikkat nahi.

## Code likho

Input padho, `take` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(k) hai.

Aam galti: `slice(pos - 1, k)` likhna, jo sirf tab sahi hai jab `pos` 1 ho.

**slice padhta hai, splice kaatta hai.**
