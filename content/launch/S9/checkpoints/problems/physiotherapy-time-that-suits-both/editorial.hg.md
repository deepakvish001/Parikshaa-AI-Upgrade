## Samasya

**Kam se kam k minute wale common free blocks gino aur pehla block dhoondo.**

```text
Input    Output
2 3 10   3 5
50 90
0 30
5 18
20 65
70 75
```

Sort karne par lists hain 0 se 30 aur 50 se 90, aur doosri 5 se 18, 20 se 65 aur 70 se 75. 13, 10 aur 15 minute wale common hisse 10 ki limit tak pahunchte hain, 5 minute wala nahi. Print hone wala jodi ginti aur pehla start hai.

## Samasya samjho

- Period `l` se `r` tak hai, aur uski length `r - l` hai.
- Ek insaan ke periods alag alag hain, to do common hisse kabhi judkar ek nahi bante.
- Input ka kram time ke baare me kuch nahi batata.

> **Note:** Kyunki har insaan ke periods chhoote nahi, isliye ek pair ka overlap poora shared block hota hai.

## Hal tak pahuncho

### Example 1: ek lamba period aur chhote periods

Maano patient 0 se 100 tak free hai, aur doosra 40 se 45, 1 se 4 aur 90 se 91, aur k = 2. Sort karke: 1 se 4, 40 se 45, 90 se 91. Overlaps 3, 5 aur 1 minute ke hain, to do kaam ke hain aur pehla 1 par shuru hota hai.

**Kyun ye example?** Lamba period pehle shuru hota hai par use rakhna padta hai, isse pehle start wale ko hatane ka rule toot jaata hai.

### Brute force

Har pair milana sahi hai, par 20000 periods ke saath ye 400 million pairs hain.

### Optimal

Dono lists sort karo. Har list ka pehla bacha period dekho. Unka common hissa bade start se chhote end tak hai; agar wo kam se kam `k` lamba hai to gino. Chhote end wala period doosri list me aage kisi se nahi mil sakta, isliye use paar kar do. Har step ek period hatata hai.

## Code likho

Input padho, `sharedSlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:physiotherapy-time-that-suits-run]]

Time complexity O(n log n + m log m) hai aur extra space O(n + m) hai.

Aam galti: pehle shuru hone wale period ka pointer badhana. Wo abhi chal raha ho sakta hai jab doosre ke agle periods shuru hon.

**Do sorted interval lists me jo pehle khatam hota hai, uska kaam khatam.**
