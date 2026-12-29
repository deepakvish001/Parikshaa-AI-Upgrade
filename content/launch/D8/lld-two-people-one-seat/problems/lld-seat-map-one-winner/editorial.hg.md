## Samasya

**Ek saath aayi bahut bookings mein se exactly ek ko seat jeetne do.**

```text
Input              Output
6                  yes
hall h1 a1 a2      no
book h1 a1 meera   meera
book h1 a1 ravi    a2
owner h1 a1        no
free h1
book h1 a9 ravi
```

Meera ko `a1` khaali milti hai aur mil jaati hai. Ravi baad mein aata hai to mana hota hai, aur `a9` is hall mein hai hi nahi.

## Samasya samjho

- "Khaali hai kya?" aur "ab meri hai" ek hi step hai, do nahi.
- `true` jawab ek vaada hai: seat par isi insaan ka naam hai.
- Desk se sawaal dekhne aur likhne ke beech mein aata hai, aur wahin doosra thread ghus sakta hai.

> **Note:** Pehle dekhna aur baad mein us dekhe hue par kaam karna check-then-act race kehlata hai.

## Hal tak pahuncho

### Example 1: seat `b4`, jo anu aur dev dono ko chahiye

Bina lock ke anu ko `b4` khaali dikhti hai aur wo desk se poochti hai. Dev ko bhi khaali dikhti hai aur wo bhi poochta hai. Dono ko haan milta hai, dono likhte hain, aur aakhri naam dev ka rehta hai. Anu ke paas us seat ka ticket hai jo uski nahi. Lock ke saath dev bahar rukta hai jab tak anu ka naam likha na jaaye, phir use seat bhari dikhti hai.

**Kyun ye example?** Ek seat aur do log poori galti dikhane ke liye kaafi hain.

### Brute force

`book` waise likho jaise ek thread ke liye. Har akela command sahi hai, aur rush mein ek seat kai guests ko mil jaati hai.

### Optimal

`SeatMap` mutex ko usi data ke paas rakhta hai jise wo bachata hai. Har public method `lock_guard` se shuru hota hai, isliye bahar wala use bhool nahi sakta aur har `return` lock chhod deta hai. Mutex member hai, static nahi, isliye hall ek doosre ko pareshan nahi karte.

```text
  thread 1 --+
  thread 2 --+--> SeatMap ----------------> «interface» Desk
  thread 3 --+    - mutex (one per hall)      allows(person)
                  - seat -> person                ^
                  book, cancel                    |
                  owner, freeSeats        FrontDesk (the program's)
```

## Code likho

Ek `SeatMap` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log s) for a booking, O(s log s) for freeSeats hai aur extra space O(s) hai.

Aam galti: Do chhote lock, ek dekhne ka aur ek likhne ka. Har step safe hai, par likhte waqt tak faisla purana ho chuka hota hai.

**Poore faisle ko lock karo, uski har line ko alag alag nahi.**
