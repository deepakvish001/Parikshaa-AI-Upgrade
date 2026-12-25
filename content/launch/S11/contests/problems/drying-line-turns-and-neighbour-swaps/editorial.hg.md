## Samasya

**Turns aur padosi badalne ke saath line sambhalo aur har doosre matke ke sum batao.**

```text
Input   Output
6 5     9
3 1 6   11
2 1 4   4
3 1 6
1 2 4
3 2 5
```

Jagah 1, 3, 5 ka sum pehle 9, badalne ke baad 11 hai, aur palatne ke baad jagah 2 aur 4 par matke 3 aur 1 hain.

## Samasya samjho

- Type 3 action jagah `l, l + 2, ...` padhta hai, sab ek hi parity ki.
- Odd length ka turn har matke ki parity rakhta hai, even length ka turn badal deta hai.
- `n` 10^8 tak hai, to line store nahi ho sakti.

> **Note:** Do sequences, odd jagah aur even jagah, par har action aasaan hai.

## Hal tak pahuncho

### Example 1: saat ki line

1 2 3 4 5 6 7 lo aur jagah 2 se 5 palto. Line 1 5 4 3 2 6 7 banti hai. Odd jagah par pehle 1 3 5 7 the, ab 1 4 2 7 hain; even jagah par pehle 2 4 6 the, ab 5 3 6. Tukde 3, 5 aur 2, 4 ulte hue aur badle gaye, kyunki length 4 even hai.

**Kyun ye example?** Even turn wahi case hai jisme dono sequences tukde badalti hain.

### Brute force

10^8 jagah ka array 8000 baar time me nahi palta ja sakta.

### Optimal

Line ko odd jagah aur even jagah ki sequences me baanto. Hissa `l..r` har ek me ek lagataar tukda hai. Padosi badalna dono tukde badalta hai. Palatna dono ko ulta karta hai, aur length even ho to unhe badalta bhi hai. Type 3 ka sum ek tukde ka total hai. Implicit treap tukde kaatta aur jodta hai; node step 2 ya -2 wala number run hai, to shuru me har sequence ek node hai, aur har cut zyada se zyada ek node badhata hai.

## Code likho

Input padho, `sunnySums` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:drying-line-turns-and-neighbou-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: run ko ulta karte waqt uska pehla number aur step na badalna.

**Jab action parity mila de, to har parity ko alag structure me rakho aur tukde beech me bhejo.**
