## Samasya

**lo ≤ x ≤ hi wale wo w-digit tickets gino jinka ulta roop bhi isi range me ho.**

```text
Input   Output
1200    4
1399
```

1200 se 1399 ka ticket 1 se shuru hota hai. Ulta padhne par wo apne aakhri digit se shuru hota hai, to wo bhi 1 hai. Beech ke digits 2 ya 3 hone chahiye, jisse 4 tickets milte hain.

## Samasya samjho

- Saare tickets ki width same hai, to strings numbers ki tarah compare hoti hain.
- Ulte number ko lo aur hi dono se compare karna padta hai.
- Jawab bahut bada ho sakta hai, isliye modulus lo.

> **Note:** Ticket ka ulta roop digits doosre sire se leta hai, isliye banate hue hi check ho sakta hai.

## Hal tak pahuncho

### Example 1: do digits

lo = 15 aur hi = 62 lo. Ticket 27 bika hai par 72 nahi, to wo unsafe hai. Ticket 34 se 43 milta hai jo bika hai. 34 banate hue digit 3 ulte ka aakhri digit banta hai, aur phir 4 uska pehla. Baad me lagaya digit faisla karta hai.

**Kyun ye example?** Isse dikhta hai ki ticket ka baad wala digit ulte ke purane comparison ko badal deta hai.

### Brute force

Har bika ticket lo aur ulta karo. 5000 digits me ye namumkin hai.

### Optimal

Ticket baayen se daayen bharo. Ticket ke liye do flags rakho: abhi tak lo ke barabar, abhi tak hi ke barabar. Position i par rakha digit ulte number ki position w-1-i ka digit bhi hai. Wo pehle rakhe saare ulte digits se bada place hai. To wahan bound ke digit se bada ya chhota ho to wahi faisla karta hai, barabar ho to purana state rehta hai. Aakhir me wo states rakho jinme ulta number kam se kam lo aur zyada se zyada hi ho. Har position par sirf 36 states hain.

## Code likho

Input padho, `countBothWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-ticket-read-backwards-run]]

Time complexity O(w · 36 · 10) hai aur extra space O(36) hai.

Aam galti: ulte number me pehle alag digit ko faisla karne dena, jo sirf ticket ke liye sahi hai.

**Ulte number me sabse naya digit sabse important hota hai.**
