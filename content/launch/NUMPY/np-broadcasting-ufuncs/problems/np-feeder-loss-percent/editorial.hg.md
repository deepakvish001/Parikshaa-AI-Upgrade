## Samasya

**Zero se kabhi divide kiye bina har mahine aur har feeder ka loss percent nikaalo.**

```text
Input     Output
1         25.00 0.00
2 2       -1.00 -1.00
400 400   12.50 -1.00
0 0
300 400
0 0
```

Feeder 0 ne har mahine `400` units bheje aur `300` aur `400` bill kiye, to mahine `25.00` aur `0.00` dikhate hain. Dono mahine milakar `800` mein se `100` units khoye. Feeder 1 ne kuch nahi bheja, to har value `-1.00` hai.

## Samasya samjho

- Band mahina bhi total mein ginta hai; wo bas dono mein `0` jodta hai.
- `overall` total units se aata hai, mahino ke percents se nahi.

> **Note:** `sent = 0` wale cell mein `billed` bhi `0` hai, to wahan division `0 / 0` hota.

## Hal tak pahuncho

### Example 1: ek chhota aur ek bada mahina

Ek feeder `10` units bhejta hai aur `5` bill karta hai, phir `990` bhejta hai aur `990` bill karta hai. Mahine `50` aur `0` percent dikhate hain. Unka mean `25` hai, par `1000` mein se sirf `5` units khoye, yaani `0.5` percent.

**Kyun ye example?** total har mahine ko uske bheje gaye units ke hisaab se wazan deta hai.

### Brute force

Har cell par loop, `if sent == 0` check, warna divide; overall ke liye har row ko jodo. Sahi hai, par har cell par dheema Python kaam hai.

### Optimal

Ufunc tumhare diye array mein `out` se likh sakta hai, aur `where` batata hai ki kaunse cells compute karne hain. Pehle `out` ko `-1.0` se bharo, phir `np.divide` ko `where=s > 0` ke saath call karo: unsafe cells kabhi divide nahi hote aur `-1.0` hi rehte hain. Yahi helper dono answers deta hai: ek baar tables par, ek baar un row totals par jo `np.add.reduce(..., axis=1)` deta hai.

## Code likho

Input padho, `loss_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f * m) hai aur extra space O(f * m) hai.

Aam galti: apne `out` ke bina `where` lagana; tab chhode gaye cells mein memory ka kuch bhi pada rehta hai.

**`where` ke saath hamesha apna `out` do, jisme chhode gaye cells ki value pehle se ho.**
