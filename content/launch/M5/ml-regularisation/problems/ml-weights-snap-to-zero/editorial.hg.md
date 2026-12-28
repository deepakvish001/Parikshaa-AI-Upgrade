## Samasya

**Wo weights nikalo jinse squared error ka aadha plus har weight ke size ka daam sabse kam ho, jab columns orthogonal hon.**

```text
Input     Output
1         1 2.500000000 0.000000000 -0.375000000
4 3 2
1 1 2
1 -1 2
1 1 -2
1 -1 -2
3 1 2 6
```

Columns ke `y` ke saath products 12, -2 aur -8 hain. Har size se daam 2 hatao to 10, 0 aur -6 bachte hain, aur squared lengths 4, 4 aur 16 hain.

## Samasya samjho

- Pehla print hua number un weights ki ginti hai jo theek 0 hain.
- Columns ki lambai alag ho sakti hai, isliye har weight apni squared length se divide hota hai.
- Product daam ke barabar ho to weight 0 hai.

> **Note:** Squares par daam, jaise ridge mein, weights ko sirf chhota karta hai. Size par daam kuch ko bahar bhi kar deta hai, isliye jawab batata hai ki kaunse kaaran zaroori nahi.

## Hal tak pahuncho

### Example 1: do kaaran

Columns (2, 0) aur (0, 1), y = (3, -4), daam 2. Products 6 aur -4 hain. Daam ke baad 4 aur -2. 4 aur 1 se divide karne par 1 aur -2.

**Kyun ye example?** Ek weight negative hai aur lambai alag hai, yahi do jagah hain jahan jaldi ka formula galat hota hai.

### Brute force

Har weight ke liye positive aur negative values ka sabse neecha point nikalo aur 0 se compare karo. Ye sahi hai, par 2,048 rows aur 32 columns par plain loops wahi kaam dheere karte hain jo ek matrix product kar deta hai.

### Optimal

Square kholne par kisi term mein do alag weights nahi bachte, isliye har ek ki apni chhoti cost hai. Positive taraf slope hai squared length guna weight, minus `r`, plus daam. Ye `(r - lam) / length` par zero hai, jo tabhi maana jaata hai jab positive ho. Negative taraf iska mirror hai. Beech mein 0 wala kona jeetta hai.

## Code likho

Input padho, `snap_weights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(d) hai.

Aam galti: Pehle `r` ko squared length se divide karna aur phir poora daam hatana. Daam ko bhi divide karna hota hai.

**Size se daam hatao, 0 par ruk jao, aur sign wapas lagao.**
