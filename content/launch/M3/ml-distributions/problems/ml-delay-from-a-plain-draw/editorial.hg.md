## Samasya

**Chance ke formula ko minutes ke liye solve karke saade draws ko deri mein badlo, aur usi formula se minutes ko wapas chance mein badlo.**

```text
Input               Output
2                   6.931471806 23.025850930
2 2 10.0            0.632120559 0.000000000
0.500000 0.900000   0.000000000
10.00 0.00          0.393469340 0.632120559 0.864664717
1 3 4.0
0.000000
2.00 4.00 8.00
```

Mean 10 aur draw 0.5 ke liye e^(-x/10) = 0.5 chahiye, isliye x = 10 · 0.693147 = 6.931472. Mark 10 ka chance 1 - e^(-1) = 0.632121 hai.

## Samasya samjho

- Draw ek chance hai, aur uska jawab ek samay hai.
- `mean` average deri hai, ek minute mein trains ki ginti nahi.
- 0 minute se pehle kuch nahi ho sakta, isliye wo chances 0 hain.

> **Note:** Yahi tareeka har us distribution par chalta hai jiska chance formula ulta padha ja sake. Simulations, dropout masks aur network ki random shuruaat, sab saade draws se shuru hote hain.

## Hal tak pahuncho

### Example 1: 4 minute mean wali bus

Draws 0.2 aur 0.8. 0.2 ke liye: 1 - u = 0.8, uska natural log -0.223, isliye deri 0.89 minute. 0.8 ke liye: 1 - u = 0.2, log -1.609, isliye deri 6.44 minute.

**Kyun ye example?** Dono draws beech se barabar door hain, par deri nahi: lambi deri kam aati hai par sach mein lambi hoti hai.

### Brute force

Har draw ke liye range ko aadha karte hue minutes dhoondho. Ye sahi hai par ek number par lagbhag 100 steps leta hai, aur formula ko ek hi chahiye.

### Optimal

u = 1 - e^(-x/mean) se e^(-x/mean) = 1 - u milta hai. Natural log se x = -mean · log(1 - u). Ye poore array par ek saath chalta hai. Marks mein negative values ki jagah 0 rakho aur formula lagao: F(0) 0 hai.

## Code likho

Input padho, `late_minutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: u ka log le lena. Deri phir bhi sahi jaisi dikhti hai, par chhote draw ko lambi deri milti hai, aur draw 0 par log toot jaata hai.

**Saada draw chance ke curve par ek oonchai hai; seedha jao aur neeche ki value padho.**
