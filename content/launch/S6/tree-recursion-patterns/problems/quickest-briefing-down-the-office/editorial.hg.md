## Samasya

**Sabse jaldi wala minute batao jab tak sabne rule sun liya ho.**

```text
Input           Output
6               8
1 2 3 -1 -1 5
```

Team wale junior se shuru karo to 8, doosre se shuru karo to 10, isliye jawab 8.

## Samasya samjho

- Number us insaan ko samjhane ki talk ka time hai.
- Senior do juniors se ek saath baat nahi kar sakta.
- Junior poori talk sunne ke baad hi shuru karta hai.

> **Note:** Senior ki dono talks hoti hi hain, to result sirf unke kram se badalta hai.

## Hal tak pahuncho

### Example 1: chhoti talk ke peeche badi team

`1 1 9 20` lo. Left junior ki talk 1 aur team 20 ki hai. Right ki talk 9 aur team nahi. Left pehle max(21, 10) = 21 par khatam. Right pehle max(9, 30) = 30. To 21.

**Kyun ye example?** Lambi talk hamesha pehle nahi honi chahiye; uske peeche ki team tay karti hai.

### Brute force

Har do juniors wale senior par dono kram try karo aur har plan simulate karo. Plans har aise senior ke saath double hote hain, to ye bas chhote office par chalta hai.

### Optimal

Ek junior ki team ke andar kya hota hai wo is par nirbhar nahi ki wo kab shuru hui. To har team ka apne start se ek tay time hai. Talks x, y aur team times a, b ke liye left pehle max(x + a, x + y + b) par khatam hota hai, aur right pehle max(y + b, x + y + a) par. Chhota lo. Na hone wala junior talk 0 aur team 0 hai, to wahi formula chalta hai.

## Code likho

Input padho, `briefingTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quickest-briefing-down-the-off-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: dono juniors ko ek saath sunwana, jisse max(x + a, y + b) aata hai jo bahut chhota hai.

**Pehle teams solve karo, phir bas kram bachta hai.**
