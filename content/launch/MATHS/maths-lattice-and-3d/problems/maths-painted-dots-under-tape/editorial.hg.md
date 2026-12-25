## Samasya

**Har segment par wo lattice points gino jinka `x + y` even hai.**

```text
Input     Output
4         5
0 0 4 4   2
0 0 4 2   3
1 0 7 0   0
0 1 3 4
```

Chaaron tapes 5, 3, 7 aur 4 lattice points se guzarte hain. Dots sirf even sum par hain, to 5, 2, 3 aur 0 bachte hain.

## Samasya samjho

- Dono ends gine jaate hain.
- Tape ek hi point bhi ho sakta hai.
- Coordinates 10^9 tak hain, to ek tape par 2 billion lattice points ho sakte hain.

> **Note:** Do coordinates ka difference 2·10^9 tak ho sakta hai, jo 32-bit limit ke paas hai. 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: ek tape jiska step barabar nahi

(1,1) se (7,4) wala tape lo. dx = 6 aur dy = 3, to g = 3 aur ek step (2,1) hai. Points (1,1), (3,2), (5,3), (7,4) hain, sums 2, 5, 8, 11. Sum har baar 3 badhta hai, to parity palatti hai, aur tape ke neeche 2 dots hain.

**Kyun ye example?** Yahan step odd hai, to dot wale aur khaali points baari-baari aate hain.

### Brute force

Ends ke beech har integer x try karo aur wahi rakho jahan y integer ho. Ek tape 2·10^9 chauda ho sakta hai, to ye bahut slow hai.

### Optimal

g ko |dx| aur |dy| ka gcd lo. Segment ka har lattice point start se (dx/g, dy/g) ke poore t steps par hota hai, kyunki step ke dono hisson me koi common factor nahi. To t 0 se g tak chalta hai. Har step par x + y, dx/g + dy/g se badalta hai. Ye even ho to saare g + 1 points ka rang start jaisa hai. Odd ho to rang baari-baari badalta hai: even start se g//2 + 1 dots, odd start se (g + 1)//2. g 0 ho to tape ek point hai.

## Code likho

Input padho, `dotsUnder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-painted-dots-under-tape-run]]

Time complexity O(q log C), C is the largest coordinate hai aur extra space O(1) hai.

Aam galti: har odd case me aadhe points le lena. Jawab pehle point ke rang par tikta hai.

**Segment ke lattice points gcd ke barabar size wale steps hain.**
