## Samasya

**Period wale lamps on aur off hote hain, aur hum diye gaye second par flash karne wale lamps ginte hain.**

```text
Input   Output
7       2
1 3 1   3
1 2 1   2
3 7 0
1 7 0
3 7 0
2 2 0
3 7 0
```

Second 7 par lamps (3,1), (2,1) aur baad me (7,0) sab flash karte hain. To jawab 2 aur 3 hain, aur lamp 2 off hone ke baad 2.

## Samasya samjho

- Lamp t par tab flash karta hai jab t mod p, r ke barabar ho, kyunki r, p se chhota hai.
- Sawaal aur badlaav mile-jule aate hain.
- Sawaalon ke seconds zyada se zyada 100000 hain.

> **Note:** 320 se bade period wala lamp zyada se zyada 312 baar flash karta hai.

## Hal tak pahuncho

### Example 1: Do tarah ke lamps

B = 10 lo. Lamp (4, 1) table ki row 4, cell 1 me jaata hai. Lamp (30, 2) seconds 2, 32, 62 waghairah me likha jaata hai. Second 62 ka sawaal array se 1 padhta hai aur phir row 4 ka cell 62 mod 4 = 2 dekhta hai, jo khaali hai. Jawab 1 hai.

**Kyun ye example?** Ye dikhata hai ki har lamp do jagahon me se sirf ek me rakha jaata hai.

### Brute force

Har sawaal par har lamp check karne me lagbhag 30000 · 30000 checks lagte hain, limit se bahut zyada.

### Optimal

B = 320 chuno. p ≤ B ke liye har jodi (p, r) ka counter rakho; badlaav ek step hai aur sawaal B counters jodta hai. p > B ke liye badlaav ko har second r, r+p, … par 100000 tak jodo; ye zyada se zyada lagbhag 312 steps hain aur sawaal ek cell padhta hai. Har event lagbhag 320 steps ka hai.

## Code likho

Input padho, `countFlashes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ridge-lamps-flashing-at-second-run]]

Time complexity O(q · √T) hai aur extra space O(B^2 + T + q) hai.

Aam galti: Counter ki jagah flag rakhna, ya loop ko second 100000 se pehle rok dena.

**Jab ek tareeka chhoti values par slow ho aur doosra badi par, to dono lagao aur seema square root ke paas rakho.**
