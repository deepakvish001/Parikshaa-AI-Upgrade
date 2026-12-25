## Samasya

**Coins se games khelne ke baad prize toys ki ginti aur bache tickets batao.**

```text
Input       Output
3           3 3
20 6 5 4    0 0
7 10 3 2    1 0
12 4 7 21
```

20 coins aur 6 ka game: 3 games aur 15 tickets. Toy 4 ka hai, to 3 toys me 12 tickets lagte hain aur 3 bachte hain. Baaki cases bhi aise hi hain.

## Samasya samjho

- Sirf poore games khele ja sakte hain, to bache coins kisi game ke kaam ke nahi.
- Trade se pehle saare tickets ek saath jud jaate hain.
- `t` cases ek dusre par asar nahi karte.

> **Note:** Dono steps integer division hain. Kram zaroori hai: pehle games, phir tickets, phir toys.

## Hal tak pahuncho

### Example 1: spare coins wali chhoti visit

25 coins, 4 ka game, har game 6 tickets aur toy 10 ka lo. 6 games aur 36 tickets hote hain. Isse 3 toys aur 6 tickets bachte hain.

**Kyun ye example?** Isme coins bhi bachte hain aur tickets bhi, to dono divisions ka kaam dikhta hai.

### Brute force

Loop me ek ek game khelo aur ek ek toy lo. 10^9 games par ye bahut slow hai, par isse samajh aata hai ki nikaalna kya hai.

### Optimal

`games = m // c` nikaalo. Phir `tickets = games * w`. Toys `tickets // p` hain aur bachat `tickets % p`. Har case me bas kuch operations.

## Code likho

Input padho, `countPrizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:arcade-coins-to-prize-toys-run]]

Time complexity O(1) per case hai aur extra space O(1) hai.

Aam galti: `tickets` ko 32-bit `int` me rakhna. Product 10^18 ke paas ja sakta hai.

**Type chunne se pehle har product ki sabse badi value check karo.**
