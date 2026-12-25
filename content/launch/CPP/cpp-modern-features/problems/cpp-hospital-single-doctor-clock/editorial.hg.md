## Samasya

**Jab time arabon minutes tak ho sakta hai, to har patient kab khatam hoga kaise nikaalein?**

```text
Input           Output
5               10 1 0
arrive 0 1 10   waiting 1
arrive 2 1 5    14 3 7
arrive 3 3 4    19 2 12
look 10         31 4 0
arrive 30 2 1   idle
```

Patient 1 doctor ko 0 se 10 tak rakhta hai. 10 par doctor urgency 1 se pehle urgency 3 chunta hai, to patient 3 10 se 14 tak aur patient 2 14 se 19 tak.

## Samasya samjho

- Time sirf tab badhta hai jab koi command bada `t` laaye.
- `t` par finish, `t` ke arrival se pehle aata hai.
- Ek command kai visits khatam kar sakti hai, har agli wahan se shuru jahan pichhli khatam hui.

> **Note:** finish times `int` ke range se bahar jaate hain, to `long long`.

## Hal tak pahuncho

### Example 1: der se look

Time 0 par teen patients aate hain, har ek ko 5 minute chahiye, urgency 1, 1 aur 3, aur agli command `look 100` hai. Patient 1 khaali doctor ke paas aaya aur 5 par khatam hota hai. Phir patient 3 pehle, 5 se 10 tak, wait 5. Patient 2 10 se 15 tak, wait 10. Teeno lines `waiting 0` se pehle print hoti hain.

**Kyun ye example?** agli visit 5 aur 10 par shuru hoti hai, 100 par nahi.

### Brute force

Ghadi ek ek minute tick karo aur har minute check karo ki koi khatam hua ya aaya. Commands arab minute door ho sakti hain, to arbon steps bekaar ho sakte hain.

### Optimal

Chalti visit ko uske finish time wale tuple mein rakho, aur waiting tuples ki priority queue jo urgency phir minus id se order kare. `advance` tab tak `nullopt` deta hai jab tak finish `upto` par ya pehle na ho; warna sabse achha waiting patient lekar purane finish time par shuru karta hai. `optional` se caller tab tak loop chalata hai jab tak kuch bacha ho, aur `enum class` batata hai ki doctor busy hai ya nahi.

## Code likho

Ek `Doctor` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: agle patient ko `upto` par shuru karna, jo aise khaali minute jodta hai jo the hi nahi.

**Simulation mein agle ghatna par jao, agle minute par nahi.**
