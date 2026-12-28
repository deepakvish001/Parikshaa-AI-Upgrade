## Samasya

**Har shed apne beech ke columns se jo bana sakta hai wo nikaalo, parts jodo, aur belts par chale numbers gino.**

```text
Input             Output
1                 2.000000 1.000000
2 2 3 2 2         7.000000 -1.000000
2 1               7.000000 1.000000
0.00 0.00 -1.00   8
5.00 0.00
1.00 0.00
0.00 1.00
1.00 -1.00 2.00
0.00 1.00 1.00
1.00 0.00
2.00 1.00
1.00 -1.00
```

Shed 0 ke paas beech ke columns 0 aur 1 hain, shed 1 ke paas column 2. Parts ka jod (2, -1) aur (2, 1) hai, aur `b2` pehle column ko 5 se uthata hai.

## Samasya samjho

- Shed ke liye print hone wali sabse badi absolute value uske part ki hai, `b2` se pehle.
- Jis shed ke paas column nahi, wo part nahi bhejta, par `Y` use bhi milta hai.
- Ek part mein `n · o` numbers hain, aur poore `Y` mein bhi utne hi.

> **Note:** Beech ki table mein `n · f` numbers hain. Wo kabhi nahi chalti, aur jab `f` `o` se bahut bada ho to yahi fayda hai.

## Hal tak pahuncho

### Example 1: ek row, do columns

Beech ki row (3, 4) hai. Doosri table ki rows (1, 0) aur (2, 5) hain, aur `b2` (1, 1) hai. Shed 0 (3, 0) deta hai, shed 1 (8, 20). Sum (11, 20) hai, `b2` ke saath (12, 21).

**Kyun ye example?** Dono sheds usi ek output number mein jodte hain, 3 aur 8. Isliye outputs kat-te nahi; wo judte hain.

### Brute force

Beech ka har number seedhe loops se nikaalo aur uska hissa uske shed ke part mein jodo. Sabse bade case mein ye 300 · 300 · 120, lagbhag 11 million steps hain, plain Python mein dheema.

### Optimal

Beech ka har column `W1` ka ek column, `b1` ka ek number aur `W2` ki ek row leta hai. Isliye shed ek slice `s` leta hai aur ek chhota block product nikaalta hai. `max` ek baar mein ek hi number dekhta hai, isliye wo kuch bhi jodne se pehle ho sakta hai. Ginti ke liye, `busy` sheds ke paas columns hain: `busy - 1` parts andar jaate hain aur `Y` ki `k - 1` copies bahar.

## Code likho

Input padho, `split_block` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · f · (d + o)) hai aur extra space O(k · n · o) hai.

Aam galti: Har shed se `b2` judwana. Tab sum mein wo `k` baar hota hai, aur ek shed ho to galti dikhti hi nahi.

**Wahan kaato jahan pehli table khatm aur doosri shuru hoti hai, phir sirf outputs ko milna padta hai.**
