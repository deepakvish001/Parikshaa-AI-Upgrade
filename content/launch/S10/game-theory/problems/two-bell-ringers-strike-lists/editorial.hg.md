## Samasya

**1 se n tak ki shuruaati gintiyon me chaaron kismon ko gino.**

```text
Input   Output
6       2 1 2 1
2 2 3
1 1
```

Ek strike baaki ho to sirf Bala chal sakta hai, aur chhe par Asha dono taraf se jeetti hai.

## Samasya samjho

- `A` Asha ki list hai aur `B` Bala ki.
- Jo strike ginti bache hue se badi hai wo use nahi hoti.
- Jawab me chaar number hain jinka jod `n` hai.

> **Note:** Wahi s baari par depend karke achha ya bura ho sakta hai.

## Hal tak pahuncho

### Example 1: ek list doosri ke saamne

A = {1} aur B = {2} lo. s = 1 par Asha maar sakti hai aur Bala nahi, to asha. s = 2 par Asha 1 maarti hai, 1 bachta hai, jahan Bala nahi chal sakta, to wo jeetti hai. Bala 2 maarkar jeet jaata hai. To 2 first hai.

**Kyun ye example?** Lists alag hain, to dono tables turant alag ho jaati hain, aur ek table kaafi nahi.

### Brute force

Har strike try karke baaki ke baare me poochhne wala recursion exponential hai, aur har s ke liye tables dobara bharna bhi karib n squared leta hai.

### Optimal

winA[s] batata hai ki s baaki hon aur baari Asha ki ho to wo jeet pakki kar sakti hai. Ye sach hai agar koi allowed a aisi position chhode jahan Bala apni baari par jeet na sake. winB[s] iska ulta roop hai. Dono ko sirf chhoti values chahiye, to 1 se n tak saath saath bharo. Phir dono jawab kism batate hain: dono sach to first, dono galat to second, aur ek sach to us player ka naam.

## Code likho

Input padho, `ringOutcomes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-bell-ringers-strike-lists-run]]

Time complexity O(n · (p + q)) hai aur extra space O(n) hai.

Aam galti: dono players ke liye ek hi table rakhna, jisse lists mil jaati hain.

**Jab moves player par depend karein, to player bhi state ka hissa hai.**
