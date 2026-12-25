## Samasya

**Function total bhi return kare aur ye bhi bataye ki total hai hi nahi, kaise?**

```text
Input               Output
3 3                 total 40
soap 30             total 0
pen 10              no bill
coupon -40
2 soap pen
3 soap pen coupon
2 pen milk
```

Pehli basket 40 ki hai. Doosri mein coupon sum ko theek 0 kar deta hai, phir bhi bill hai. Teesri mein `milk` hai jiska price nahi.

## Samasya samjho

- `0` aur negative totals normal jawab hain.
- Ek bhi anjaan naam poori basket bigaad deta hai, chahe kahin bhi ho.

> **Note:** khaali basket mein koi anjaan naam nahi, to uska bill 0 hai.

## Hal tak pahuncho

### Example 1: coupons aur ek anjaan item

`tea` 8 ki aur `gift` -8 ka lo. Basket `tea gift` se 0 banta hai, jo `total 0` print hota hai. Basket `tea gift jam` teesre step par `jam` ko missing paati hai aur kuch nahi return karti, chahe pehle do ka sum theek bana tha.

**Kyun ye example?** ye zero sum aur "sum nahi" ko alag karta hai.

### Brute force

Har naam ke liye poori price list ghoomo. 20000 naam aur 1000 items par ye do crore string checks hain, sahi par fizool.

### Optimal

-1 jaisi magic value yahan nahi chalegi, kyunki -1 bhi total ho sakta hai. `std::optional<int>` mein number hota hai ya kuch nahi. Har naam `find` se dhoondo, jo map mein kuch nahi jodta. Na mile to turant `return nullopt`. Warna price jodo, aur ant mein `return sum`; number khud bhara hua `optional` ban jaata hai.

## Code likho

Input padho, `billTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total k * log n) hai aur extra space O(1) hai.

Aam galti: dabbe ki jagah value check karna: 0 wala bhara `optional` bhi bhara hai, aur `if (total)` sirf ye poochta hai ki bhara hai ya nahi.

**Jab "jawab nahi" ho sakta ho, use type mein rakho, kisi khaas number mein nahi.**
