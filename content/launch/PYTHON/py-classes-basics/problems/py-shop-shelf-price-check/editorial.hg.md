## Samasya

**Class galat numbers kaise mana kare jab program `shelf.price = x` saade attribute ki tarah hi likhta hai?**

```text
Input         Output
2 6           ok
new 1 20 10   bad
price 1 0     20 10 200
show 1        ok
sell 1 4      20 6 120
show 1        none
show 2
```

Shelf price 20 aur stock 10 se banti hai. Price 0 likhne par raise hota hai, to 20 rehta hai aur value 200. 4 bikne ke baad stock 6 aur value 120. Place 2 kabhi bani hi nahi.

## Samasya samjho

- Mana ki gayi write kuch bhi nahi badalti.
- `value` program kabhi store nahi karta; wo abhi ke do numbers se poochhi jaati hai.
- `sell` bas `stock` padhna aur phir likhna hai, isliye setter use bhi check karta hai.

> **Note:** constructor wahi numbers mana kare jo baad ki write mana karti hai.

## Hal tak pahuncho

### Example 1: zarurat se badi sale

Price 8 aur stock 2 wali shelf banao. Command `sell 1 3` pehle `stock` padhti hai, 2 milta hai, aur -1 likhti hai. Setter dekhta hai ki -1, 0 se neeche hai aur store karne se pehle raise karta hai, to stock 2 hi hai aur value 16.

**Kyun ye example?** check setter mein rehta hai, isliye `-=` bhi usse bach nahi sakta.

### Brute force

Price aur stock ko saade numbers rakho aur har badlav se pehle `if` likho. Time utna hi lagta hai, zyada se zyada 5000 commands, par har nayi command ko check dobara chahiye, aur jo chhoot gaya wahan se galat number ghus jaata hai.

### Optimal

Property padhne aur likhne ko method call bana deti hai. Getter `_price` lautata hai, setter range check karke hi store karta hai. `__init__` mein hum `self.price` assign karte hain, `self._price` nahi, to banate waqt bhi wahi check chalta hai. `value` ka sirf getter hai, isliye write par Python khud `AttributeError` deta hai, aur value har baar nayi nikalti hai.

## Code likho

Ek `Shelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(k) hai.

Aam galti: constructor mein `price * stock` bacha lena; pehle badlav ke baad value purani ho jaati hai.

**Data ko wahin guard karo jahan wo likha jaata hai, aur jo nikala ja sakta hai use nikalo.**
