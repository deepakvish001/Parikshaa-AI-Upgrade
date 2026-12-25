## Samasya

**Bookings ke peeche kitne customers hain aur ek customer ki sabse zyada bookings batao.**

```text
Input   Output
4       2 3
1 1
2 2
1 2
3 3
```

Booking 3 phone 1 aur card 2 use karti hai, to wo booking 1 aur 2 ko jodti hai. Booking 4 kisi se nahi milti, to 2 customers, bade wale ki 3 bookings.

## Samasya samjho

- Phone aur card ke numbers alag duniya hain.
- Milaan chain me aage chalta hai.
- Hum bookings ginte hain, phones nahi.

> **Note:** Baad ki booking do groups ko jod sakti hai jo do alag customers lag rahe the.

## Hal tak pahuncho

### Example 1: teen bookings ki chain

Bookings (1, 1), (2, 2) aur phir (1, 2). Pehli do me kuch common nahi. Teesri phone 1 aur card 2 use karti hai, to teeno ek customer hain, 3 bookings.

**Kyun ye example?** Isse dikhta hai ki aate waqt diya label aakhri nahi hota.

### Brute force

Bookings ke har pair ko milaao aur labels tab tak copy karo jab tak kuch na badle. 50000 bookings me arbon comparisons hote hain.

### Optimal

Har phone aur har card ka ek node banao, cards ko 200000 se shift karke taaki takraav na ho. Har booking apne phone ko card se jodti hai. Saare joins ke baad do bookings ek customer ki tabhi hain jab unke phones ka root same ho. Us root se bookings gino. Alag roots ki ginti customers hai, aur sabse badi ginti doosra jawab.

## Code likho

Input padho, `countCustomers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-bookings-how-many-custo-run]]

Time complexity O(n α(n)) hai aur extra space O(phones + cards) hai.

Aam galti: phone aur card ko ek hi numbering dena, jisse phone 5 card 5 samajh liya jaata hai.

**Jab records keys share karte hain, to keys ko unite karo aur records root se gino.**
