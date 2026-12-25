## Samasya

**Khoonton ko order me kam se kam groups me todo, har group radius R ke circle me aana chahiye.**

```text
Input   Output
4 3     2
0 0
2 1
10 10
10 13
```

Pehle do khoonte paas hain aur ek station share karte hain. Teesra unse door hai, to doosra station aakhri do leta hai.

## Samasya samjho

- Station kisi bhi real point par ho sakta hai.
- Group lagataar khoonte hain: order matter karta hai.
- Group tab fit hota hai jab uske smallest enclosing circle ka radius zyada se zyada R ho.

> **Note:** Agar ek group fit hai, to uska har hissa bhi fit hai.

## Hal tak pahuncho

### Example 1: ek chhoti walk, ek lambi chhalaang

R = 3 aur khoonte (0,0), (6,0), (3,1), (20,0) lo. Pehle do theek 6 door hain aur (3,0) wale station se fit hain. Teesra usse 1 doori par hai, to judta hai. Chautha nahi judta, to use doosra station milta hai. Jawab 2.

**Kyun ye example?** Isse boundary case dikhta hai: theek R doori wala khoonta serve hota hai.

### Brute force

Har group ko uske do ya teen khoonton wale saare circles se check karo, phir best split chuno. Ye sirf lagbhag das khoonton tak chalta hai.

### Optimal

Achhe group ke hisse bhi achhe hote hain, isliye sabse lamba pehla group lena kabhi bura nahi. Uska end dhoondhne ke liye lambai ko 1, 2, 4, 8 se badhao aur phir step aadha karo, to L lambai wale group ka kharch lagbhag L log L hai. Ek lambai ko randomised smallest circle se check karo: khoonte random order me jodo aur sirf tab dobara banao jab koi khoonta bahar gire. Centre ko fraction rakho, to har test sirf poore numbers se hota hai.

## Code likho

Input padho, `fewestStations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-base-stations-for-surve-run]]

Time complexity O(n log n) expected hai aur extra space O(n) hai.

Aam galti: har group ke liye saare bache khoonton par binary search karna. Bahut chhote groups ho to kharch lagbhag n guna n ho jaata hai.

**Jab jawab chhota ho sakta hai, to use doubling se dhoondho, poori range se nahi.**
