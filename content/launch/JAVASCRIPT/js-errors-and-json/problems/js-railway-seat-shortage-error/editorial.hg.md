## Samasya

**Aisa error kaise throw karein jo bataye kitni seats kam hain, aur sirf usi kism ko pakdein?**

```text
Input   Output
2 4     booked 3
5 2     waitlist 2
1 1 3   SeatError: coach 2 is short by 1 | coach 2 short 1 | true
2 1 4   booked 2
1 2 3
2 2 2
```

5 mein se 3 seats book hone ke baad coach 1 mein 2 bachti hain, to 4 ki request 2 se waitlist hoti hai. 2 seats wale coach mein 3 ki seedhi booking `SeatError` ko program tak jaane deti hai, jo uska name, message aur fields print karta hai.

## Samasya samjho

- Error ek object hai, isliye tumhari class use extra fields de sakti hai.
- `super(message)` `message` bharta hai; `name` badalne tak `Error` hi rehta hai.
- `instanceof` batata hai ki error kis class ne banaya.

> **Note:** jo coach hai hi nahi wo alag galti hai aur use waitlist nahi banana chahiye.

## Hal tak pahuncho

### Example 1: do tarah ki failure

6 seats wala ek coach lo aur 10 maango. `free` 6 hai, isliye `take` call hone se pehle `short` 4 wala `SeatError` throw hota hai, aur 6 seats bani rehti hain. `request` mein `instanceof SeatError` true hai, to `waitlist 4` return hota hai. Ab coach 9 maango. `free` `RangeError` throw karta hai, test false hai, aur error dobara throw hota hai.

**Kyun ye example?** dono errors usi `catch` block mein aate hain, aur sirf test unhe alag rakhta hai.

### Brute force

Ek sentence wala saada `Error` throw karo, aur baad mein number us sentence se kaat kar nikalo. Tab tak chalta hai jab tak koi message ka ek shabd na badle, aur ye tumhare errors ko doosron se safely alag nahi kar sakta.

### Optimal

`Error` ki subclass banao. Uska constructor sentence `super` ko deta hai, name set karta hai aur numbers rakhta hai. `reserve` chart chhoone se pehle use throw karta hai. `request` catch karta hai, sirf us class ke liye waitlist text deta hai, aur baaki sab bina badle rethrow karta hai.

## Code likho

Ek `SeatError` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: har error pakad kar `e.short` padhna, jo galat coach par `waitlist undefined` print karta hai.

**Jo samajhte ho use pakdo, jo nahi samajhte use aage jaane do.**
