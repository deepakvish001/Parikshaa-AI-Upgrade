## Samasya

**Diye niyam se jaane wale numbers ek-ek karke hatao aur jo bacha wo batao.**

```text
Input            Output
8                40 70 60 90
50 2 3
30 4 5
80 6 7
20 0 0
40 0 0
70 8 0
90 0 0
60 0 0
5
50 30 99 80 20
```

Tie par 50 ki jagah 40, 30 ki jagah 20, tie par 80 ki jagah 70, phir 20 hatta hai, bachta hai 40 70 60 90.

## Samasya samjho

- Anjaan numbers kuch nahi badalte.
- Do taraf hon to value me paas wala padosi upar aata hai, tie par chhota.
- List pehle node, phir left, phir right print hoti hai.

> **Note:** Kaun upar aata hai isse shape badalta hai, isliye hamesha agla bada lene ki aadat alag jawab deti hai.

## Hal tak pahuncho

### Example 1: do taraf wala ek removal

20 ke left me 12 aur right me 40 hai, aur 20 hatana hai. 12, 8 door hai aur 40, 20 door, to 12 upar. List 12 40.

**Kyun ye example?** Yahan paas wala candidate chhoti taraf hai.

### Brute force

Har jaane wale ke baad list se poora tree dobara banao. Patle tree me ye billions steps hai.

### Optimal

Upar wala node yaad rakhte hue jaane wale tak chalo. Do children hon to dono candidates dhoondho, doori se chuno aur number upar copy karo. Ab hatne wale node ka zyada se zyada ek child hai: use upar wale node par latka do. Aakhir me stack se tree list karo.

## Code likho

Input padho, `removeStaff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-extension-directory-aft-run]]

Time complexity O(q · h + n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki jaane wala top ho sakta hai, tab root hi badalna padta hai.

**Har deletion zyada se zyada ek child wale node ko hata kar khatam hota hai.**
