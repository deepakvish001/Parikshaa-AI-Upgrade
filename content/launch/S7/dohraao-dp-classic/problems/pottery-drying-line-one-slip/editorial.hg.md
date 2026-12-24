## Samasya

**Zyada se zyada bartan chuno taaki unchai badhti rahe, ek toot ki chhoot ke saath.**

```text
Input         Output
6             6
4 6 9 2 5 7
```

Akeli girawat 9 se 2 hai, to chheeon bartan chune ja sakte hain.

## Samasya samjho

- Chune hue bartanon ka kram wahi rehta hai.
- Barabar unchai badhna nahi hai.
- Poori photo me zyada se zyada ek kadam na badhe.

> **Note:** Jawab sabse lambi badhti line plus ek nahi hai.

## Hal tak pahuncho

### Example 1: beech me ek toot

3, 7, 1, 4 lo. Badhta hissa 3, 7 ke 2 bartan hain. 7 se 1 wali chhoot lekar 1 aur 4 jodte hain: chaaron bartan.

**Kyun ye example?** Chhoot hi do achhe hisson ko jodti hai.

### Brute force

Bartanon ka har group try karke na badhne wale kadam gino. 2000 bartanon par 2^2000 groups hain.

### Optimal

Har bartan i ke liye `clean[i]` rakho, wahan khatam hone wali bina toot ki best lambai, aur `used[i]`, zyada se zyada ek toot wali. Har pehle wale bartan j ko dekho. Agar wo chhota hai to dono lambaiyan seedhe aage badhti hain: clean se clean, used se used. Agar chhota nahi, to ye kadam hi toot hai, isliye sirf `used[i]` badh sakta hai, aur sirf `clean[j]` se. Jawab sabse badi value hai. Do loops karib bees lakh steps lete hain.

## Code likho

Input padho, `mostPots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pottery-drying-line-one-slip-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: girawat par `used` se `used` badha kar chhoot do baar le lena.

**Ek chhoot matlab state ki ek aur layer.**
