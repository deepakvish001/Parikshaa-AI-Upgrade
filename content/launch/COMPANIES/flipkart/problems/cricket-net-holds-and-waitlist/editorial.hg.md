## Samasya

**c nets ka booking desk chalao jisme expire hone wale holds, priority se bump, waitlist aur reports hain.**

```text
Input          Output
1 10 8         HELD
BOOK 1 11 1    HELD BUMPED 11
BOOK 2 12 2    WAITING
BOOK 3 13 1    BUMPED
STATUS 4 11    ERR NOT_HELD
PAY 5 11       1 0 0 1 1
REPORT 12      OK
PAY 21 13      OK
CANCEL 30 13
```

Ek net. Booking 11 held hoti hai, phir unchi priority wali booking 12 use bump karti hai. Booking 13 kisi ko bump nahi kar sakti, to wait karti hai. 12 ka hold minute 12 par khatam hota hai aur 13 net leti hai. Wo 21 par pay karti hai, apne hold ke 22 par khatam hone se pehle, aur baad me cancel karti hai.

## Samasya samjho

- Net sirf held ya paid booking se bharta hai.
- Expiry commands ke beech me apne time par hoti hai, agli command ke time par nahi.
- Report har baar ginne ke bajay chalte hue counts rakhne se banta hai.

> **Note:** Waitlist se aayi booking ka hold expiry ke pal se shuru hota hai, isliye ek command expiry ki poori chain chala sakta hai.

## Hal tak pahuncho

### Example 1: ek net wali chain

Ek net, hold ki lambai 3, minute 1 par chaar bookings. Pehli 4 tak held, doosri 4 se 7, teesri 7 se 10 aur chauthi 10 se 13. Minute 10 par status chauthi ko held batata hai, aur 12 par report abhi bhi ek hold aur teen expired ginta hai.

**Kyun ye example?** Agar promoted hold command ke time se shuru karte, to doosri booking minute 10 par held rehti, jo galat hai.

### Brute force

Saari bookings ek list me rakho aur agli expiry, bump wala hold aur agli waiting booking usme dhoondo. 30000 commands par ye karodon steps hain.

### Optimal

Har hold `h` minute ka hai aur holds time ke kram me shuru hote hain, to unke end time sirf badhte hain: expiry ek queue se ho jaati hai. Har priority ke liye holds ka stack rakho, jiska top sabse naya hai, aur waiting bookings ki queue. Jis booking ki state badal chuki hai, uski entry top ya front par aate hi chhod do. Har booking har container me ek hi baar jaati hai, to kul kaam O(q) hai.

## Code likho

Input padho, `book` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cricket-net-holds-and-waitlist-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: list ke beech se paid ya cancelled bookings hatana, ya pehle saari expiry karke baad me nets bharna.

**Jab saare timers ki lambai barabar ho, to priority queue ki jagah queue kaafi hai.**
