## Samasya

**Wo pehla minute batao jab dono devices ke online rehte hue poori copying ho chuki ho.**

```text
Input     Output
2 3 2 7   23
0 10
12 30
3 8
9 17
20 26
```

Shared stretches 3 se 8, 9 se 10, 12 se 17 aur 20 se 26 hain. Har stretch me 2 setup minute jaate hain, to pehla 3 minute copy karta hai, doosra kuch nahi aur teesra 3 minute. Ek minute baaki hai, aur chautha stretch minute 22 se copy shuru karta hai, to copy minute 23 par poori hoti hai.

## Samasya samjho

- Window `s e` `e - s` minute ki hoti hai.
- Har shared stretch me `setup` dobara lagta hai.
- Copy ho chuke minute kabhi nahi jaate.

> **Note:** Ek device ki windows aapas me touch nahi karti, isliye do windows ka har overlap ek poora shared stretch hai.

## Hal tak pahuncho

### Example 1: ek badi window aur do chhoti

Laptop 0 se 50 tak online hai. Phone 4 se 9 aur 20 se 40 tak, setup 3 aur need 10 hai. Pehla stretch 2 minute copy karta hai. Doosra 23 par copy shuru karta hai aur 8 minute baaki hain, to 31 par khatam.

**Kyun ye example?** Laptop ki ek window phone ki dono windows se milti hai, isliye sirf phone ka pointer aage badhta hai.

### Brute force

Har laptop window ko har phone window se intersect karo aur overlaps time ke kram me jodo. Dono ki 20000 windows par ye 400 million jodiyan hain, bahut slow.

### Optimal

Har log me ek pointer rakho. Current jodi baad wale start se pehle wale end tak overlap karti hai. Useful length hai overlap minus `setup`. Agar ye baaki kaam poora kar de, to jawab start plus `setup` plus baaki hai. Warna sirf positive hone par ghatao, aur jo window pehle khatam ho uska pointer badhao, kyunki wo aage kisi se nahi milegi.

## Code likho

Input padho, `finishMinute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:backup-across-two-online-logs-run]]

Time complexity O(n + m) hai aur extra space O(1) besides the input hai.

Aam galti: negative useful length ghata dena, jisse chhote stretch ke baad baaki kaam badh jaata hai.

**Do sorted window lists me jo window pehle khatam ho use chhod do.**
