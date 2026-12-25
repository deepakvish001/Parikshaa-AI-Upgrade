## Samasya

**Gate par faisla aise kaise karein ki sirf zaroori checks chalein, aur purani comma line kya nikalti hai?**

```text
Input     Output
1 100 5   C 1 -1 10000
0 1       CU 2 1 20000
2 1       CUW 3 0 30000
2 1       CUW 3 0 40000
1 1       C 0 0 50001
3 0
```

Chai sirf card poochhti hai. Pehla lunch coupon se bharta hai, to wallet poochha hi nahi jaata. Baad mein `U` fail hota hai aur `W` chalta hai. Card na ho to sirf `C` print hota hai.

## Samasya samjho

- Letters batate hain kaunse checks chale, isliye ek extra call galat answer hai.
- `meals_left` visit ke baad wale paise use karta hai.

> **Note:** free chai ko coupon use nahi karna chahiye.

## Hal tak pahuncho

### Example 1: bina coupon wala student

Coupon nahi, 70 rupaye, card dikhaya, lunch. `ask_card` `C` print karta hai aur true hai. Price 65 hai, zero nahi. `ask_coupon` `U` print karta hai aur false hai, to `ask_wallet` `W` print karta hai aur true hai: way 3 hai aur 5 rupaye bachte hain, to aur lunch nahi. Slip line mein pehle `visits` badhta hai, `blocked` mein 0 judta hai, aur aakhri hissa value deta hai.

**Kyun ye example?** har check isliye chala kyunki pehle wale se faisla nahi hua tha.

### Brute force

Bache khaane price tab tak ghata kar gino jab tak paisa kam na pade. Do billion rupaye par har visit mein karodon steps hain, aur free khaane par bina guard ke loop kabhi nahi rukta.

### Optimal

`?:` pehle condition dekhta hai aur phir sirf ek branch, to inki kadi checks ko kram se poochhti hai aur pehle jawab par ruk jaati hai. Ek division bache khaane deta hai, aur ek aur `?:` free khaane ko zero se divide hone se bachata hai. Comma operator left se right chalta hai aur aakhri hissa lautata hai.

## Code likho

Input padho, `gate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: teeno jawab pehle variables mein rakh lena; logic sahi hai par checks print kar chuke hote hain.

**Jo call kuch dikhne wala karti hai, use sirf wahan likho jahan wo honi hi chahiye.**
