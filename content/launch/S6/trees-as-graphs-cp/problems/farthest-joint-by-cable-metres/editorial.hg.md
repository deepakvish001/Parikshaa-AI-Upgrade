## Samasya

**Transformer se metres me sabse lambe raaste wala joint nikaalo.**

```text
Input    Output
6 1      5 41
1 2 5
2 3 5
1 4 40
4 5 1
2 6 30
```

Joint 1 se joint 4, 40 m door hai aur joint 5 usse 1 m aage, yaani 41 m. Joint 6, 35 m aur joint 3, 10 m par hai.

## Samasya samjho

- `w` ek cable ki lambai hai.
- Raaste ki doori uski lambaiyon ka jod hai.
- Tie me chhota joint number jeetta hai.

> **Note:** Tree me har joint tak ek hi raasta hai, to shortest-raasta dhoondhne ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: kam lambi cables banaam zyada chhoti cables

Cables 1-2 3 m, 2-3 3 m aur 1-4 5 m lo, transformer 1 par. Joint 3 do cables se 6 m door hai, joint 4 ek cable se 5 m. Jawab joint 3, 6 m.

**Kyun ye example?** Isse dikhta hai ki na cables ki ginti faisla karti hai na sabse lambi ek cable; jod faisla karta hai.

### Brute force

Poori cable list baar baar dekho jab tak har joint ko doori na mil jaye. Lambi line me har joint ke liye ek sweep lag sakta hai, lagbhag n square steps.

### Optimal

Tree ko `s` par root karo aur breadth-first order me visit karo. Child ki doori parent ki doori plus cable ki lambai hai. Har nayi doori ko best se milao, aur barabar ho to chhota number rakho.

## Code likho

Input padho, `farthestJoint` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farthest-joint-by-cable-metres-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: metres jodne ki jagah cables ginna.

**Tree me weighted depth root se chalta hua jod hai.**
