## Samasya

**Wo saaman gino jinki total katauti unke margin se zyada hai, aur pehla aisa saaman batao.**

```text
Input         Output
4 2           1 2
50 60 50 10
1 2 30
2 3 50
```

Pehla offer saaman 1 aur 2 par 30 kaat-ta hai. Doosra saaman 2 aur 3 par 50 kaat-ta hai. To katautiyan 30, 80, 50, 0 hain aur sirf saaman 2 margin se upar hai.

## Samasya samjho

- Offer `l` se `r` tak har saaman ko chhoota hai, dono sire shamil.
- Alag offers ki katautiyan ek hi saaman par jud jaati hain.
- Margin ke barabar katauti theek hai.

> **Note:** Kisi bhi saaman ko dekhne se pehle saare offers pata hain. Isliye updates ke beech me kisi saaman ki katauti chahiye hi nahi.

## Hal tak pahuncho

### Example 1: teen saaman aur do overlap wale offers

Margins 20, 20, 20 aur offers `1 3 15` aur `3 3 15` lo. Position 1 par +15 aur position 4 par -15 likho. Phir position 3 par +15 aur position 4 par -15. Chalta total 15, 15, 30 banta hai. Sirf saaman 3, 20 ko paar karta hai, to jawab `1 3` hai.

**Kyun ye example?** Overlap sirf ek saaman par hai, to dikhta hai ki do offers milkar ghaata karte hain jabki akela koi nahi karta.

### Brute force

Har offer ke saaman par chalkar `d` jodo. Agar 30000 offers lagbhag 30000 saaman cover karein, to karib 900 million jod honge.

### Optimal

Total katauti sirf wahan badalti hai jahan offer shuru ya khatam hota hai. `change[l]` me `d` jodo aur `change[r + 1]` se `d` ghatao. Left se right chalte hue `cut += change[item]` isi saaman ki katauti hai. Use margin se milao, gino aur pehla yaad rakho. Ek billion ke 30000 offers ke liye 64-bit total chahiye.

## Code likho

Input padho, `lossItems` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-offers-items-sold-at-loss-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: chalti katauti ko 32-bit `int` me rakhna. Wo ghoom kar negative ho jaati hai aur asli ghaata chhoot jaata hai.

**Jab bahut saari ranges padhne se pehle judti hain, to sirf sire mark karo.**
