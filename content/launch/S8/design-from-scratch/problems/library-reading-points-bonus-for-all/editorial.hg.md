## Samasya

**Members ke points rakho, judne, jaane aur sab maujooda members ke bonus ke saath.**

```text
Input       Output
8           15
join 4 10   7
join 9 3    8
bonus 5     -1
get 4
join 2 7
get 2
leave 9
get 9
```

5 ke bonus ke waqt members 4 aur 9 hain, to 4 ke 15 hain aur 9, 8 ke saath jaata hai. Member 2 baad me judta hai aur 7 hi hain.

## Samasya samjho

- Bonus sirf unhe milta hai jo us waqt member hain.
- Dobara join karne par purane points badal jaate hain.
- Points lagbhag 10^14 tak badh sakte hain.

> **Note:** Poochho ki "sabke liye" update kis par lagta hai: aaj ke members par, ya aane wale par bhi.

## Hal tak pahuncho

### Example 1: ek pehle aur ek baad wala member

Bonus total 0 hai. A 20 ke saath judta hai, stored 20. Bonus 6: total 6. B 20 ke saath judta hai, stored 20 - 6 = 14. Bonus 1: total 7. A ke 20 + 7 = 27 hain, aur B ke 14 + 7 = 21.

**Kyun ye example?** Dono same points se jude par alag totals rakhte hain, sirf judne ke waqt ki wajah se.

### Brute force

Har bonus har member me jodo. 50000 members aur 50000 bonus par 2.5 billion additions.

### Optimal

Bonus par entries ko mat chhuo. `given` rakho, saare bonus ka sum. Har member ke liye points minus join ke waqt ka `given` store karo. Asli points stored number plus `given` hain. Leave wahi lautata hai aur entry hata deta hai.

## Code likho

Ek `PointsBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-reading-points-bonus-f-run]]

Time complexity O(1) for each operation hai aur extra space O(q) hai.

Aam galti: judne wale points jaise ke taise store karna, to naye log purane bonus le lete hain.

**Ek saajha badlav ek variable me reh sakta hai.**
