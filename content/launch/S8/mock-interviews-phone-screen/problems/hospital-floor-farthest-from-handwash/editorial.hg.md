## Samasya

**Wo khula cell batao jiska sabse paas wala hand wash sabse door hai.**

```text
Input     Output
1 7       1 4 3
H.....H
```

Stations row ke dono siron par hain. Beech wala column dono se 3 steps door hai, kisi bhi doosre floor cell se zyada.

## Samasya samjho

- Jawab sirf `.` cell ho sakta hai; station aur deewar nahi.
- Cell ki doori uske sabse paas wale station tak hai.
- Jis cell ka kisi station tak raasta nahi, wo har doori se upar hai.

> **Note:** Grid me zyada se zyada 200000 cells hain, par ek side akeli bahut lambi ho sakti hai.

## Hal tak pahuncho

### Example 1: do station aur ek band sira

Ek row `.H..H` lo. Dono station 0 se shuru karo. Column 1 ko pehle station se 1 milta hai. Column 3 ko pehle se 1, aur column 4 ko doosre se 1. Teeno floor cells 1 step door hain, to jawab column 1 hai.

**Kyun ye example?** Sab barabar hain, to sirf tie ka niyam faisla karta hai.

### Brute force

Har floor cell se bahar chalo jab tak station na dikhe. 200000 cells wale floor par ek station ho to billions steps.

### Optimal

Search ko ulta karo. Saare stations ko distance 0 par ek queue me daalo aur ek-ek step failao. Cell pehli baar apne sabse paas wale station se hi pahunchta hai. Har cell queue me ek baar aata hai. Phir floor row dar row padho aur sabse badi value wala pehla cell rakho, na pahunche cell ko sabse bada maan kar.

## Code likho

Input padho, `farthestSpot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hospital-floor-farthest-from-h-run]]

Time complexity O(r·c) hai aur extra space O(r·c) hai.

Aam galti: band kamron ko bhool jaana, jinke cells tak search pahunchti hi nahi.

**Kai shuruaati points, ek hi BFS.**
