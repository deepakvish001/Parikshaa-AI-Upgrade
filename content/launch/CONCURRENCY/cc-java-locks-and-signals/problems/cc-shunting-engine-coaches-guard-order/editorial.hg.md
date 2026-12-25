## Samasya

**Teen threads engine, coaches aur guard van bilkul sahi order mein kaise lagayein?**

```text
Input   Output
2       E1 C1 G1
1 1     E2 C2 G2
```

Dono trains mein ek coach hai. To order `E1 C1 G1` aur phir `E2 C2 G2` hai, chahe koi bhi thread pehle start ho.

## Samasya samjho

- Thread ye tay nahi kar sakta ki doosre kab chalenge, isliye use khud rukna padta hai.
- Coaches ki ginti har train mein alag hai, aur `0` bhi ho sakti hai.

> **Note:** ek, do, teen ki fixed baari yahan kaafi nahi hai.

## Hal tak pahuncho

### Example 1: khali train

`c = [0, 2]` lo. State kehti hai engine, to guard aur coach threads sote hain. Engine lagta hai, train 1 mein coach nahi, to state guard van ho jaati hai. Van ke baad state phir engine. Train 2 ke liye state coach hai aur `left = 2`; do coaches ke baad guard van.

**Kyun ye example?** ye dikhata hai ki engine ke baad ki state ko coach count dekhna hi padta hai.

### Brute force

Har thread ek `volatile` state par ghoomta rahe jab tak uski baari na aaye. Order sahi hai, par rukne wala thread bekaar mein processor ko busy rakhta hai.

### Optimal

`next` (engine, coach ya van), `train` aur `left` ko ek `ReentrantLock` ke andar rakho. Har method lock leta hai, `while (next != mine) turnChanged.await();` mein rukta hai, apna piece lagata hai, state aage badhata hai aur `signalAll()` karta hai. Engine `left = coaches[train]` karke coach ya van chunta hai. Coach `left` ghatata hai aur zero par van ko baari deta hai. Van agli train par le jaata hai.

## Code likho

Ek `Shunting` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t + C) hai aur extra space O(1) hai.

Aam galti: `if` se rukna, ek shared condition par sirf `signal()` karna jisse galat thread jaage, ya bina coach wali train bhoolna.

**Order ko chhoti si state machine likho, phir har thread ko apni state ka intezaar karne do.**
