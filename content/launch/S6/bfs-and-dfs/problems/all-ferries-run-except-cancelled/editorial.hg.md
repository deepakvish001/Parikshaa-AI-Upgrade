## Samasya

**Island s se sabse badi ride distance, us par kitne islands, aur kitne pahunch se bahar hain, batao.**

```text
Input   Output
5 7 1   4 1 0
1 3
1 4
1 5
2 4
2 5
3 5
2 1
```

Island 1 se sirf island 2 khula hai, phir har island sirf agle ko kholta hai. To distances 0, 1, 2, 3 aur 4 hain.

## Samasya samjho

- Jo ferry list me nahi, wo chalti hai.
- Cancel sirf ek direction rokta hai.
- Island s distance 0 par gina jaata hai.

> **Note:** Chalti ferries lagbhag 10^10 ho sakti hain, to unki list nahi ban sakti.

## Hal tak pahuncho

### Example 1: ek band ferry

4 islands, s = 1 lo, aur sirf 1 se 4 cancel karo. Island 2 aur 3, 1 ride door. Island 4 intezaar karta hai, phir island 2 use leta hai. To D 2 hai, aur wahan 1 island.

**Kyun ye example?** Ek jagah se band island aksar doosri jagah se mil jaata hai, isliye use waiting list me rehna chahiye.

### Brute force

Har island se saare n islands try karo aur cancelled chhodo. 10^5 islands par ye 10^10 checks hain.

### Optimal

Unreached islands ki list rakho aur queue se search karo. x se list dekho. Jinki x se ferry cancel hai wo list me rehte hain. Baaki sabko distance plus 1 milta hai, wo queue me jaate hain aur list se hatte hain. Island utni hi baar ruk sakta hai jitni cancelled ferries hain, to kul kaam n + m hai.

## Code likho

Input padho, `farthestIslands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:all-ferries-run-except-cancell-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: dono directions cancel kar dena.

**Jab gayab edges kam hon, to edges ki jagah unvisited nodes par loop lagao.**
