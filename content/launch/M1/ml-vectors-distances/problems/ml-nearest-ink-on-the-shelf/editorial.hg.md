## Samasya

**Har dot ke liye sabse paas ki syaahi ka row aur uski doori nikaalo.**

```text
Input       Output
1           1 5.000000
3 2 3       0 103.077641
200 30 40
0 0 0
60 80 210
0 3 4
100 15 20
```

Dot (0, 3, 4) row 1 ki kaali syaahi se 5 door hai. Dot (100, 15, 20) rows 0 aur 1 se barabar door hai, isliye row 0 jeetti hai.

## Samasya samjho

- Har row ek syaahi ya ek dot hai, har column ek channel.
- Jawab mein har dot ka ek row number aur ek doori hai, har syaahi ka nahi.
- Barabar doori par chhota row number jeetta hai.

> **Note:** Yahi khoj sabse paas ka word, chehra ya gaana dhoondhti hai, jab wo vectors mein likhe hon.

## Hal tak pahuncho

### Example 1: ek chhoti shelf

Syaahi 10 aur 40 hain, ek hi channel, aur dot 22 hai. Farq ke squares 144 aur 324 hain. Sabse chhota row 0 par hai, aur uska root 12 hai.

**Kyun ye example?** Isse dikhta hai ki root ek hi baar chahiye, chunne ke baad.

### Brute force

Har dot ko har syaahi se channel dar channel milao. 3000 dots, 3000 syaahi aur 16 channels par ye plain Python mein 144 million steps hain.

### Optimal

Dono arrays ko bade type mein badlo. Farq ka square do squares aur ek product mein khulta hai, isliye poora table matlab squares ke do sums, minus ek matrix product ka do guna. Syaahi ke saath `argmin` pehla sabse chhota deta hai. Itne bade poore numbers float64 mein exact rehte hain, isliye barabari bani rehti hai.

## Code likho

Input padho, `closest_ink` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k · q · d) hai aur extra space O(k · q) hai.

Aam galti: `uint8` mein ghatana. Wahan 5 minus 10 matlab 251 hai, aur paas ki syaahi achanak door dikhti hai.

**Type bada karo, squared doori ka table banao, chuno, aur root sabse ant mein lo.**
