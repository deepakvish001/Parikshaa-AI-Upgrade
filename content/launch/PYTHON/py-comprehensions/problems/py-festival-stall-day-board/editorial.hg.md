## Samasya

**Do level wale tie rules se winner kaise chunein jab din khali bhi ho sakta hai?**

```text
Input        Output
1            160 toys books
3
chaat 50 2
toys 80 5
books 30 1
```

Coupons jud kar 160 hote hain. Toys ne 80 jama kiye, sabse zyada. Books ko ek complaint mili, sabse kam.

## Samasya samjho

- Busy ka tie sabse pehle stall ko jaata hai.
- Shaant ka tie sabse baad wale stall ko jaata hai.
- Bina stall wala din bhi ek line print karta hai.

> **Note:** dono tie rules ulti disha mein khinchte hain.

## Hal tak pahuncho

### Example 1: poora tie

Stalls `tea 6 2` aur `ice 6 2` lo. Busy ke liye dono ki key `(6, -2)` hai, to `max` pehle wale tea ko rakhta hai. Shaant ke liye ulta padhte hain: ice pehle aata hai, uski key `(2, -6)` tea ke barabar hai, to `min` ice rakhta hai. Line `12 tea ice` hai.

**Kyun ye example?** wahi do stalls sirf jagah ki wajah se alag title jeette hain.

### Brute force

Ek loop mein ab tak ka best rakho, pehla rakhne ke liye `>` aur aakhri ke liye `>=`. Chalta hai, par har comparison likhni padti hai aur ek galat nishaan seedhe cases pass kar deta hai.

### Optimal

Key tuple rule ko order mein kehta hai: `max` ke liye `(coupons, -complaints)`, `min` ke liye `(complaints, -coupons)`. Dono functions pehla best item dete hain, isliye shaant wala `reversed(stalls)` padhta hai. `default=None` khali din sambhalta hai, aur khali ka `sum` pehle se `0` hai.

## Code likho

Input padho, `day_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total) hai aur extra space O(1) hai.

Aam galti: tuples par seedha `max` lagana, jisse naam wo tie tay karta hai jisse uska koi lena dena nahi.

**Poora rule key mein likho, aur khali ke liye default do.**
