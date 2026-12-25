## Samasya

**1 se n tak ke seat numbers ki sabse chhoti list likho jo saare rise aur fall nishaan maane.**

```text
Input   Output
5       2 1 5 4 3
FRFF
```

FRFF me pehli do seats girti hain, to 2 1. Seats 3, 4 aur 5 ek lamba fall hain, to 5 4 3.

## Samasya samjho

- 1 se n tak har number theek ek baar lagta hai.
- `R` matlab agla number bada, `F` matlab chhota.
- Sabse chhoti matlab jahan pehli baar farak ho wahan chhota number.

> **Note:** Koi fall na ho to jawab bas 1 se n hai, jisse chhoti list ho hi nahi sakti.

## Hal tak pahuncho

### Example 1: beech me ek fall

4 seats aur nishaan RFR lo. 1 daalo, nishaan R hai, to 1 nikaalo. 2 daalo, nishaan F hai, to ruko. 3 daalo, nishaan R hai, to pehle 3 phir 2 nikaalo. 4 daalo aur nikaalo. List 1 3 2 4 hai.

**Kyun ye example?** Rises ke beech ek chhota fall dikhata hai ki sirf girne wala hissa ulta hota hai.

### Brute force

n! permutations dictionary order me try karo aur pehli fit hone wali par ruk jao. 8 seats ke liye theek, 100000 ke liye namumkin.

### Optimal

F se judi seats ek block banati hain jise neeche jaana hai. Sabse pehle block ko ab tak ke bache sabse chhote numbers milne chahiye, bade se chhote likhe hue. Isliye numbers ek ek karke stack par daalo aur block khatam hote hi, R par ya aakhri number par, khaali karo. Har number ek baar push aur pop hota hai.

## Code likho

Input padho, `smallestOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-smallest-order-from-ma-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har F par do seats ek baar swap karna. Lagataar do falls me ek swap kaafi nahi; poora block ulta karna padta hai.

**Falls ka run lagataar numbers ka block hai, ulta likha hua.**
