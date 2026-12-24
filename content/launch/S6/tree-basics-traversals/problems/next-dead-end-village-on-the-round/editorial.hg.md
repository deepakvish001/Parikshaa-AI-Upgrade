## Samasya

**Har call ke liye `x` ke baad aane wala pehla dead end gaon batao, ya -1.**

```text
Input       Output
5           4 4 -1
5 9 2 7 4
3
9 7 2
```

Kram 7 9 4 5 2 hai aur dead end 7, 4, 2 hain. 9 aur 7 ke baad agla 4 hai. 2 ke baad koi nahi.

## Samasya samjho

- Tree ke saare numbers alag hain.
- Kram hai left raasta, gaon, right raasta.
- `x` khud apna jawab kabhi nahi.

> **Note:** Calls ke beech tree nahi badalta, to saare jawab ek baar ban sakte hain.

## Hal tak pahuncho

### Example 1: mod par teen gaon

`6 -1 9 8` lo. Kram 6, 8, 9 hai, aur sirf 8 dead end hai. 6 ke baad 8. 8 ke baad koi dead end nahi, aur 9 ke baad bhi nahi.

**Kyun ye example?** Aakhri dead end ke baad serve hone wale gaon ko -1 milta hai.

### Brute force

Har call par saare raaste chalo aur aage dead end dhoondho. 50000 gaon aur 50000 calls par ye billions of steps hai, bahut slow.

### Optimal

Apne stack se kram par ek baar chalo. Jo gaon abhi wait kar rahe hain unki list rakho. Dead end aaye to wahi sabka jawab hai, to note karo aur list khali karo. Phir abhi wale gaon ko list me daalo. Har gaon ek baar aata aur jaata hai, aur har call ek lookup hai.

## Code likho

Input padho, `nextDeadEnds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:next-dead-end-village-on-the-r-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: list khali karne se pehle dead end ko daalna, jisse wo apna hi jawab ban jaata hai.

**Gaon ko wait karne do, aur sabko ek saath jawab do.**
