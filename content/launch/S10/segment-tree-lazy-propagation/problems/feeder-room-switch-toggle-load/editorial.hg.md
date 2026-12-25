## Samasya

**Switches ki range toggle karo aur range ka ON load batao.**

```text
Input     Output
4 5       12
5 2 7 4   11
1 0 1 0   0
2 1 4
1 2 4
2 1 4
1 1 3
2 1 2
```

Shuru me feeders 1 aur 3 ON hain, to 12. 2 se 4 dabane par states 1 1 0 1 aur jawab 11. 1 se 3 dabane par 0 0 1 1, to feeders 1 aur 2 ka load 0.

## Samasya samjho

- `on[i]` shuru ki state hai.
- Type 1 states badalta hai aur kuch print nahi karta.
- Type 2 us waqt ki states dekhta hai.

> **Note:** Dabana set karna nahi hai. Nateeja har switch ki purani state par tika hai.

## Hal tak pahuncho

### Example 1: ek chhota board

Loads 6, 1, 3 lo aur states 0, 1, 0. ON load 1 hai aur total 10. Teeno dabao: ON load 10 - 1 = 9 ban jaata hai, yaani 6 + 3. Dobara dabao to phir 1.

**Kyun ye example?** Isse dikhta hai ki dabane ke liye bas total aur ON load chahiye, ek ek switch nahi.

### Brute force

Ek ek feeder palto aur jodo. 50000 feeders aur 20000 entries par ye karib 1 billion steps hain.

### Optimal

Segment tree banao. Node total load aur ON load rakhta hai. Poora node toggle ho to ON = total - ON karo aur uska pending bit palto. Bachchon par jaane se pehle pending bit dono par lagao aur saaf karo. Har entry O(log n) nodes dekhti hai.

## Code likho

Input padho, `feederLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:feeder-room-switch-toggle-load-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: pending mark ko true set karna. Saath ruke do presses ek doosre ko kaatne chahiye, isliye bit palti jaati hai.

**Jab range ka badlav node ke summary par seedha lag sakta hai, to bachchon ko baad ke liye chhod do.**
