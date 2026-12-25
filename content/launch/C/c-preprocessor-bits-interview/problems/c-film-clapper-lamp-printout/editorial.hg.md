## Samasya

**Do bina bracket ke macros aur ek static local wala program kya print karta hai, tab bhi jab loop bahut bada ho?**

```text
Input   Output
1       7 6
0 3
```

Pehle teen claps lamps 0, 1 aur 2 palatte hain, values 1, 3 aur 7 milti hain. Jale lamps ki ginti 1, 2 aur 3 hai, isliye line 7 aur 6 print karti hai.

## Samasya samjho

- `TOP` khulta hai `1u << 8 - 1` mein, aur subtraction shift se pehle hota hai, to wo 128 hai.
- `PICK(take + 5)` khulta hai `take + 5 % 5` mein, to `spot` bas `take` hai.

> **Note:** `take` poore program tak zinda rehta hai, isliye doosri input line wahin se aage chalti hai jahan pehli ruki.

## Hal tak pahuncho

### Example 1: sabse upar wala lamp

0 se shuru karo aur ek line mein aath baar clap karo. Pehle saat claps se 127 banta hai. Aathva lamp 7 palatta hai, 255 banta hai, aur ab 128 wala test sach hai, to lamps 0 aur 1 wapas off hote hain aur board par 252 rehta hai.

**Kyun ye example?** yahi pehla clap hai jahan doosra rule kuch karta hai.

### Brute force

Loop ko jaisa likha hai waisa chalao. Ye sahi hai, par ek line mein das kharab claps ho sakte hain.

### Optimal

Agli state sirf `lamps` par, jiski 256 values hain, aur `take % 8` par depend karti hai. To 2048 claps ke andar koi state dohrati hai. Har step par jale lamps ka total likhte jao, dekho repeat kahan se shuru hua, phir ek cycle ka total guna poore cycles aur bacha hissa jodo. Apna `take` lines ke beech chalta rakho.

## Code likho

Input padho, `shoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * 2048) hai aur extra space O(2048) hai.

Aam galti: macros ko aise padhna jaise unme brackets hon, ya har line par static local ko zero kar dena.

**Macro sirf text hai, aur static variable yaad rakhta hai.**
