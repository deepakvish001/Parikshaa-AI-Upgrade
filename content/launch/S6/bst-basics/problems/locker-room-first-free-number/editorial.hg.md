## Samasya

**Har lucky number ke liye usse pehla aisa locker batao jo kisi ke paas nahi.**

```text
Input    Output
5        7 7 11
6 2 3
4 0 4
9 0 5
5 0 0
10 0 0
3
4 7 9
```

4, 5, 6, 9 aur 10 liye hue hain. 4 se jawab 7, 7 khud khaali hai, aur 9 se 11.

## Samasya samjho

- Khaali x khud apna jawab hai.
- Koi aakhri locker nahi.
- Workers ke beech list kabhi nahi badalti.

> **Note:** Ek lagataar qataar ke saare numbers ka jawab ek hi hai, to ek baar nikaalo.

## Hal tak pahuncho

### Example 1: do qataarein

Liye hue: 2, 3, 8. Peeche se: 8 ke baad 9. 3 ke baad 4, kyunki 8, 3 ke turant baad nahi. 2 ke baad 3 hai, to use bhi 4 milta hai. 2 poochho to 4, 5 poochho to 5.

**Kyun ye example?** Isme ek qataar jawab share karti hai aur ek number har qataar ke bahar hai.

### Brute force

x se ek-ek locker upar chadho. 30000 workers aur 30000 lockers ki qataar par ye crore se zyada steps hain.

### Optimal

Tree ko inorder padh kar sorted list lo. Peeche se har entry ke baad pehla khaali number bharo. Worker ke liye x binary search karo: liya hua nahi to x, warna rakhi value.

## Code likho

Input padho, `freeLockers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:locker-room-first-free-number-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: qataar me aage dekhe bina x + 1 jawab dena.

**Har qataar ek baar taiyaar karo, phir har sawal ek search hai.**
