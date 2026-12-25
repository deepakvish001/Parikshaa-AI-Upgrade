## Samasya

**Kitne actors ko unke waiting time ke andar apna camera start mil sakta hai?**

```text
Input        Output
5            2
3 10 20 30
3 12 21 36
```

Pehle do actors ko ready hone ke 2 aur 1 minute baad start milta hai. Teesre ko 6 minute rukna padta, jo 5 se zyada hai.

## Samasya samjho

- Ready time se pehle wala start us actor ke kaam ka nahi.
- Theek `w` minute rukna chalta hai.
- Har start sirf ek actor ke liye hai.

> **Note:** dono lists pehle se sorted hain.

## Hal tak pahuncho

### Example 1: ek jaldi wala start

Ready times 4 aur 9, starts 2, 6 aur 20, aur `w = 3` lo. Start 2, 4 se pehle hai, isliye start pointer badhta hai. Ab 6, 4 ke 2 minute baad hai: ek shot, dono pointers badhte hain. Start 20, 9 ke 11 minute baad hai, bahut lamba, isliye actor pointer badhta hai. Actor list khatam, answer 1.

**Kyun ye example?** walk ke teeno faisle ek ek baar hote hain.

### Brute force

Har actor ko start dene ki koshish karo, aur jagah banane ke liye pehle wale actors ko doosre start par bhejo. Sahi answer milta hai par 20000 ke liye bahut mehnga hai.

### Optimal

`a` aur `b` ko sabse pehle bache actor aur start par rakho. Agar `*b < *a`, to ye start is actor aur baad walon ke liye jaldi hai: `b` badhao. Agar `*b - *a > w`, to ye actor ise ya baad wala koi start nahi le sakta: `a` badhao. Warna dono ko jodo: sabse pehle actor ko sabse pehla kaam ka start dene se koi shot nahi ghatta. Koi ek pointer end par pahunche to ruko.

## Code likho

Input padho, `countShots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(1) hai.

Aam galti: fail hone par dono pointers badhana, jisse kaam ka value phenk diya jaata hai.

**Wo pointer badhao jiska value ab kabhi match nahi hoga.**
