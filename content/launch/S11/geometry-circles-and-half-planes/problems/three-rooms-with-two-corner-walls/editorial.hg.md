## Samasya

**Do corner-se-corner deewarein jo cross na karein, aisi banao ki teen kamron me sabse chhota kamra sabse bada ho.**

```text
Input   Output
6       14
0 4
2 0
5 1
6 2
5 5
0 5
```

Hexagon ka twice-area 43 hai. Best plan 14, 14 aur 15 twice-area ke kamre deta hai, to sabse chhota 14 hai.

## Samasya samjho

- Deewar ek diagonal hai: wo bagal wale corners ko kabhi nahi jodti.
- Cross na karne wali do deewarein do kinare ke kamre aur ek beech ka kamra deti hain.
- Jawab area ka do guna hai, isliye poora number hai.

> **Note:** Deewarein corner share kar sakti hain, par dono kinare ke kamre floor kabhi share nahi karte.

## Hal tak pahuncho

### Example 1: ek pentagon

Pentagon me har kinare ka kamra lagataar teen corners ka triangle hai. Aise do triangles sirf ek corner share kar sakte hain, isliye dono deewarein ek hi corner se nikalti hain. Paanchon corners ko shared corner maan kar dekho aur best sabse chhota kamra rakho.

**Kyun ye example?** Isse dikhta hai ki ek hi corner se deewarein aksar zaroori hoti hain.

### Brute force

Deewaron ka har jod try karo aur teeno kamre naapo. Lagbhag n ki power 4 jod hain, 20000 corners ke liye bekaar.

### Optimal

Ek value X guess karo aur poochho ki kya har kamre ka twice-area kam se kam X ho sakta hai. Kinare ka kamra corners i se j ka polygon hai. Wo j ke saath badhta hai, isliye i se X tak pahunchne wali sabse chhoti run baaki ke liye sabse zyada chhodti hai, aur do pointers sab nikaal dete hain. i wali pehli run ke liye doosri run uske end ya uske baad shuru ho aur i par lautne se pehle khatam ho. Aise starts ek window banate hain jo sirf aage badhti hai, to deque sabse chhota doosra kamra deta hai. Beech wala total me se dono ghata kar hai, aur wo bhi kam se kam X ho. X par binary search karo.

## Code likho

Input padho, `bestSmallestRoom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-rooms-with-two-corner-wa-run]]

Time complexity O(n log S), S is the area hai aur extra space O(n) hai.

Aam galti: deewaron ko corner share karne se rokna, ya bhoolna ki doosra kamra corner 0 ko paar kar sakta hai.

**Sabse chhote hisse ko bada karne ke liye target tay karo aur har kinare ke hisse ko bas utna do jitna target maangta hai.**
