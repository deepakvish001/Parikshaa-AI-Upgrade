## Samasya

**Plan ke har badlav ke baad, ek minute me ek wale check par sabse lamba intezaar nikaalo.**

```text
Input   Output
4       2
3 3     2
4 1     3
5 2     1
3 -2
```

Minutes 3, 4, 5 me 3, 1 aur 2 cadets hain. Har minute apne cadets minus 1 deta hai: 2, 0, 1. Teeno ke block ka sum 3 hai, yahi sabse lamba intezaar hai.

## Samasya samjho

- Koi intezaar me ho to instructor kabhi nahi rukta.
- Intezaar wale cadets agle minutes me chale jaate hain.
- Minutes ek billion tak ja sakte hain, to zyadatar khaali hain.

> **Note:** Kisi minute ka aakhri cadet us minute ke cadets me sabse zyada intezaar karta hai.

## Hal tak pahuncho

### Example 1: pause wali queue

Minute 1 me 4 cadets aur minute 3 me 3 lo. Minute dar minute values 3, −1, 2 hain. Best block teeno hain, 4. Sach me minute 3 ka aakhri cadet saatwan hai, minute 7 me check hota hai, to 4 minute ruka.

**Kyun ye example?** Akela doosra group sirf 2 minute rukta. Pehle group ka bacha hua 2 aur jodta hai.

### Brute force

Har badlav ke baad queue chalao. 50000 badlav aur billions cadets ke saath ye khatam nahi hoga.

### Optimal

Queue Q = max(0, Q + c − 1) se chalti hai. Ise kholne par minute s ke baad Q, s par khatam hone wale stretch ke (c − 1) ka sabse bada sum hai, ya 0. Minute s ka aakhri cadet s se pehle ki queue plus c − 1 rukta hai, jo aisa hi sum hai. To jawab poori timeline ka best block hai. Jo minutes aate hain un par segment tree rakho; g khaali minutes agle minute se pehle ek value −g hain.

## Code likho

Input padho, `longestWaits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-wait-at-boot-check-run]]

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: use hue minutes ko saath chipka dena aur beech ka free time kho dena.

**Ek server wali queue asal me maximum subarray ka sawaal hai.**
