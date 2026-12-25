## Samasya

**Files ka order banao, aur chaho to ek file bhej do, taaki total kharcha sabse kam ho.**

```text
Input    Output
4        27
4 2 12
2 3 20
1 1 9
3 1 4
```

Sabse achhe order me doosri file pehle aati hai. Pehli file bhejne se uske apne 14 rupaye aur peeche wali file ke 4 rupaye bachte hain, fee 12 hai.

## Samasya samjho

- File `i` ka kharcha `c[i]` guna wo minute hai jis par wo poori hoti hai.
- File bhejne par sirf uski fee `h[i]` lagti hai, aur zyada se zyada ek bhej sakte ho.
- Total 2^31 se upar ja sakta hai, to 64 bits use karo.

> **Note:** Order aur bheji jaane wali file, dono ek ke baad ek solve ho sakte hain.

## Hal tak pahuncho

### Example 1: do files

`t = 1, c = 1` aur `t = 2, c = 4` wali files lo, fee badi hai. Doosri ka `t / c` chhota hai, to wo pehle: kharcha 8, phir doosri wali ka 3. Total 11. Ulte order me 1 + 12 = 13.

**Kyun ye example?** Yahan chhoti file ko pehle nahi karna chahiye, kyunki lambi file ko khula chhodna bahut mehenga hai.

### Brute force

Har order aur bhejne wali har file try karo. Ye n factorial se bhi zyada tries hain, to sirf 8 files tak chalta hai.

### Optimal

Do padosi `a` aur `b` ko swap karo: sirf unhi do ka kharcha badalta hai. `a` ko pehle rakhna behtar hai jab `t[a] × c[b] < t[b] × c[a]`, to `t / c` se sort karo. Ek file hatane se ye nahi badalta ki baaki do files me kaun pehle aaye. Isliye baaki ke liye wahi sorted order best hai. File `i` bhejne se `c[i] × F[i]` bachta hai, aur saath me `t[i]` guna uske baad wali saari files ke `c` ka sum. Sorted list par ek baar chalo, finish time aur bacha hua sum rakho, aur bachat minus fee ka maximum lo, ya zero.

## Code likho

Input padho, `leastLoss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:panchayat-files-one-sent-away-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bheji gayi file ke peeche wali files ko bhool jaana. Wo sab `t[i]` minute pehle poori hoti hain.

**Padosi swap se order nikaalo, phir poochho ki ek ko hatane se kya badalta hai.**
