## Samasya

**Har din sabse kam total kharche me tracks band karo ki pumps aur depots kabhi jude na rahein.**

```text
Input       Output
5 2         1
1 2 5       3
2 3 2
2 4 3
4 5 1
1 1 3 5
2 1 3 5 1
```

Din 1 me 3 se 5 ke raaste par 2, 3 aur 1 kharche wale tracks hain, to 1 kharche ka ek barrier kaafi hai. Din 2 me har pump apne sabse saste track se kat jaata hai.

## Samasya samjho

- Ek din me junctions ke do groups hain; ek group ke members jude reh sakte hain.
- Jo junctions listed nahi hain wo azaad hain: kisi bhi side par ja sakte hain.
- Track ka paisa ek baar lagta hai, jab tum use band karte ho.

> **Note:** Dono groups har din badalte hain, to sides ke baare me pehle se kuch taiyaar nahi ho sakta.

## Hal tak pahuncho

### Example 1: ek fork jise saath rakhna faayde ka nahi

Junction 2 ke neeche 3 aur 4 par depots hain, har track ka kharcha 4, aur upar junction 1 tak 10 kharche ka track. Pump 1 par hai. Junction 2 ko depot side par rakho to sirf 1-2 band hota hai, 10 me. Pump side par rakho to neeche ke dono tracks 8 me band hote hain, jo behtar hai.

**Kyun ye example?** Junction ki best side upar aur neeche wale edge ki keemat par nirbhar hai, isliye dono sides rakhni padti hain.

### Brute force

Band tracks ke saare `2^(n-1)` sets try karo. Ye 40 junctions par hi fail ho jaata hai.

### Optimal

Band karne ke baad har junction ko ek side do. Pumps pump side par, depots depot side par, aur track ka paisa tabhi jab uske ends alag hon. To do states wala DP ek din hal kar deta hai. Bina listed junction wali branches muft hain, aur do zaroori junctions ke beech ke seedhe path par zyada se zyada ek barrier lagta hai, uske sabse saste track par. Isliye sirf listed junctions aur entry order ke padosiyon ke lowest common ancestors rakho. Path minimum binary lifting se nikaalo. Phir har child ke liye `parent[side]` me `child[side]` aur `child[other] + cut` me se chhota jodo. Listed junction ki galat side par bahut bada number rakho.

## Code likho

Input padho, `leastClosing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:close-tracks-between-pumps-and-run]]

Time complexity O((n + Σ(x + y)) log n) hai aur extra space O(n log n) hai.

Aam galti: chhote tree ke edge ki keemat neeche wale junction ke paas wale track se lena. Sabse sasta track path par kahin bhi ho sakta hai.

**Tree compress karo, par yaad rakho ki har compressed path kya kar sakta hai: yahan, uska sabse sasta cut.**
