## Samasya

**Ek level se agle level me score kitni baar gira aur sabse zyada kitna gira, ye nikaalo.**

```text
Input               Output
6                   2 30
50 70 40 40 90 85
```

Padosi jode hain 50 aur 70, 70 aur 40, 40 aur 40, 40 aur 90, 90 aur 85. Sirf doosra aur aakhri joda neeche jaata hai, 30 aur 5 se.

## Samasya samjho

- `score` khelne ke order me hai.
- Drop me level ko sirf usse theek pehle wale level se compare karte hain.
- Output me pehle ginti aati hai, phir size.

> **Note:** Barabar score drop nahi hai, aur pehla level kabhi drop nahi ho sakta.

## Hal tak pahuncho

### Example 1: score jo do baar lagatar girta hai

Scores 80, 60, 55, 70 lo. 80 se 60 me 20 ka fall hai. 60 se 55 me 5 ka fall hai. 55 se 70 me score badhta hai. To 2 drops hain aur sabse bada 20 hai.

**Kyun ye example?** Do falls ek ke baad ek aate hain. Dono alag alag gine jaate hain, unhe jod kar 25 ka ek fall nahi banate.

### Brute force

Padosiyon ke saare differences likho, positive wale rakho, phir ginti aur sabse bada lo. Ye sahi hai aur ek pass leta hai, lekin ek doosri list rakhni padti hai.

### Optimal

Do variables `drops` aur `best` rakho, dono 0. Doosre level se har level par pichhla score minus abhi ka score nikaalo. Agar wo 0 se zyada hai, to `drops` me 1 jodo aur `best` aur is difference me se bada rakho.

## Code likho

Input padho, `biggestDrop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:levels-where-the-score-dropped-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: pehle score se ya ab tak ke sabse bade score se compare karna. Drop sirf padosiyon ke beech hota hai.

**Jab `i - 1` dekhna ho to loop index 1 se shuru karo.**
