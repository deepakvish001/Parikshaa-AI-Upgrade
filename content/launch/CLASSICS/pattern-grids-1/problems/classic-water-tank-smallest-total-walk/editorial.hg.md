## Samasya

**Wo khaali plot dhoondho jahan se saare gharon tak ki kul paidal doori sabse kam ho.**

```text
Input   Output
2 3     4
H.H
..H
```

Upar beech wala plot do gharon se sata hai aur teesre se 2 kadam door hai, to jod 4 hai. Baaki plots ka jod zyada hai.

## Samasya samjho

- Rasta sirf khaali plots se jaata hai. Ghar me ja sakte hain, uske paar nahi.
- Plot tabhi gina jaata hai jab wahan se har ghar tak pahuncha ja sake.
- `-1` ka matlab koi plot sahi nahi.

> **Note:** Ghar zyada se zyada 50 hain lekin plot das hazaar tak, aur yahi farq search ki disha tay karta hai.

## Hal tak pahuncho

### Example 1: do gharon wali ek seedhi gali

`H...H` lo. Teeno plots do gharon se 1 aur 3, 2 aur 2, 3 aur 1 kadam door hain. Har plot ka jod 4 hai, to jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki kai plots barabar ho sakte hain, aur sirf jod poochha gaya hai.

### Brute force

Har khaali plot se search chalao aur jo ghar mile unki doori jodo. Das hazaar plots par ye karib 100 million cell visits hain.

### Optimal

Rasta dono disha me barabar lamba hota hai. To har ghar se khaali plots par ek BFS chalao. Jis plot tak wo pahunche uske jod me doori jodo aur uska counter ek badhao. Sab searches ke baad un plots ko dekho jinka counter gharon ki ginti ke barabar hai, aur sabse chhota jod lo. Das hazaar cells ki zyada se zyada 50 searches kaafi hain.

## Code likho

Input padho, `tankWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-water-tank-smallest-to-run]]

Time complexity O(H · R · C), H is the number of houses hai aur extra space O(R · C) hai.

Aam galti: counter bhool jaana. Kuch gharon se kata hua plot chhota jod lekar galat jeet jaata hai.

**Search us taraf se shuru karo jahan shuruaati points kam hon.**
