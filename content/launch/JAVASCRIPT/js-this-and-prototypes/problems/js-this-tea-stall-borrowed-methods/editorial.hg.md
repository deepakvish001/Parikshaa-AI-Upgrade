## Samasya

**Bina methods wala stall head stall ke methods kaise use kare, aur slip `join` kaise use kare?**

```text
Input      Output
1 4        30
gate       25
1 1 3 10   gate 3 25
2 1 5      head 0 0
3 1
3 0
```

Stall 1, 10 ke daam par 3 cups bechta hai, to money 30 hoti hai, phir 5 refund ke baad 25. Uska board 3 cups dikhata hai; head ka board ab bhi khali hai.

## Samasya samjho

- `args` ek array hai, par method ko alag alag arguments chahiye: `sell` ko do, `refund` ko ek, `board` ko koi nahi.
- Sealed stall ki properties badal sakti hain par nayi nahi judti.

> **Note:** udhaar lene ka matlab function ko kisi object ke liye chalana, object ko function diye bina.

## Hal tak pahuncho

### Example 1: udhaar ke method se ek sale

`borrow(head, "sell", kiosk, [4, 6])` call karo. `head.sell` function uthaya jaata hai aur `apply` se chalta hai: `this` kiosk hai, `cups` 4 aur `price` 6. Kiosk ke cups 4 aur money 24 ho jaate hain. Slip `{ length: 1, 0: "tulsi", 1: "old" }` ko `join` dene par sirf `tulsi` milta hai.

**Kyun ye example?** head stall ke numbers hile bhi nahi, jabki saara kaam uske code ne kiya.

### Brute force

Chhote stalls ke liye selling aur refund dobara likho aur slip ka text loop se banao. Answers wahi aate hain, par har rule do jagah badalna padega, aur `borrow` ko har method ka naam pata hona chahiye.

### Optimal

`owner[method]` bas ek function hai. `apply(stall, args)` use `this` = `stall` ke saath chalata hai aur `args` ke items ek ek karke deta hai. Stall par kuch store nahi hota, to sealing se farak nahi padta. `Array.prototype.join.call(slip, "+")` kisi bhi cheez par chalta hai jisme `length` aur numbered keys hon, aur `length` par ruk jaata hai.

## Code likho

Input padho, `borrow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q * k) hai aur extra space O(n + k) hai.

Aam galti: `call(stall, args)` use karna, jo numbers ki jagah ek array bhej deta hai.

**`call` arguments ek ek karke leta hai, `apply` unhe array mein leta hai.**
