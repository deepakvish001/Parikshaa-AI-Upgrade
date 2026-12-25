## Samasya

**Aise settings store ke reads aur counts do jo purani states par laut sakta hai aur jisme entries expire hoti hain.**

```text
Input        Output
6            50
SET 1 50 3   NONE
SET 2 70 9   0
GET 1
GET 1
RESTORE 1
COUNT
```

Command 3 wala pehla `GET` key 1 ko alive paata hai, command 4 wala nahi. Command 5 state 1 par lautta hai, jahan ki ek key expire ho chuki hai.

## Samasya samjho

- State `x` command `x` ke theek baad ka store hai.
- Expiry value rakhte waqt tay hoti hai, isliye restore use naya nahi karta.
- Sirf `GET` aur `COUNT` print karte hain.

> **Note:** Jawab dene se pehle saare commands pata hain, isliye unhe kis kram me nikalein ye hamari marzi hai.

## Hal tak pahuncho

### Example 1: ek edit ke baad peeche jana

Key 5 ko 10 commands ke liye rakho, phir key 6 ko 10 ke liye, phir state 1 restore karke count karo. State 1 me sirf key 5 hai, to count 1.

**Kyun ye example?** Isme dikhta hai ki restore baad me judi cheezein hata deta hai, par ghadi ko nahi chhuta.

### Brute force

Har sawal ke liye states ki chain me peeche chalo. 30000 writes aur 30000 sawal ki lambi chain me lagbhag nau sau million steps hote hain.

### Optimal

State `i` ko state `i-1` ka child banao, ya restore par state `x` ka. Ek shared store ke saath depth first walk node me aate hi `SET` lagata hai aur nikalte waqt purani entry wapas rakhta hai. Node `i` ka read ghadi ki value `i` use karta hai. `COUNT` ke liye expiry times par Fenwick tree batata hai ki kitni stored entries ki expiry `i` ya usse kam hai; use store ke size se ghatao.

## Code likho

Input padho, `runStore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:settings-store-restore-and-exp-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: Restore hui value ko nayi life dena. Uski expiry likhte waqt hi tay ho gayi thi.

**Jab purane versions dobara zinda ho sakein, to unhe tree ki tarah dekho aur offline jawab do.**
