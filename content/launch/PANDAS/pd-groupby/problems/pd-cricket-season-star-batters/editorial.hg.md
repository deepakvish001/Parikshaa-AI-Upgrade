## Samasya

**Har us squad mein jisne kaafi runs banaye, k sabse acche batters kaun hain aur har ek ne squad ke kitne runs banaye?**

```text
Input                 Output
1                     2024 Lions Ravi 90 100.00
6 80 2                2025 Lions Ravi 70 46.67
2025 Lions Ravi 30    2025 Lions Amit 50 33.33
2025 Lions Amit 50
2025 Lions Ravi 40
2025 Lions Sonu 30
2025 Kites Meena 60
2024 Lions Ravi 90
```

Lions 2025 ke 150 hain, to Ravi ke 70 matlab 46.67 percent aur Amit ke 50 matlab 33.33 percent. Kites 80 se peeche hain. Lions 2024 alag gine jaate hain.

## Samasya samjho

- Group season aur team dono milkar hai.
- Player ke runs kai rows ka sum hain.
- Share poore squad ka hai, chune hue k ka nahi.

> **Note:** grouping ke do level hain: squad ke andar players.

## Hal tak pahuncho

### Example 1: ek squad, k barabar 1

Ek squad ki innings A 30, B 50, A 40 hain. Player sum A 70 aur B 50, squad total 120, jo `T = 100` paas karta hai. `k = 1` par sirf A chuna jaata hai, jabki sabse badi single innings B ki hai, aur A ka share 120 mein se 70, yaani 58.33.

**Kyun ye example?** rows ko rank karte to B chunta, aur chune hue runs se divide karte to 100 aata.

### Brute force

Har squad ke liye poori table dekho, har player ka sum banao, sort karo aur kaato. Sahi hai, par har squad ke liye saari rows padhta hai.

### Optimal

Teeno keys par group karke sum lo: har squad mein har player ki ek row. Season aur team par `transform("sum")` squad total ko har row ke saath likh deta hai, to squads ka filter ek saadha row filter ban jaata hai. Season, team, runs ulte aur naam seedhe order mein sort karo. Squad groups par `head(k)` har ek ke pehle k rakhta hai, aur share pehle se likhe total se divide hota hai.

## Code likho

Input padho, `star_batters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: total ko `head(k)` ke baad nikalna, players ki jagah innings rank karna, ya `rank` se extra tied players rakh lena.

**Jo cheez poore group se banti hai, use group kaatne se pehle banao.**
