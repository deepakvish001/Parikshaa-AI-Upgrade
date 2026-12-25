## Samasya

**Chalane aur radio dial ghumane dono ko ginte hue junction `n` tak sabse jaldi pahuncho.**

```text
Input       Output
3 3 2 5 1   27
1 3 100 2
1 2 4 5
2 3 4 1
```

Junction 2 wala route upar ghumane ke 15, chalne ke 4, neeche ghumane ke 4 aur chalne ke 4 deta hai.

## Samasya samjho

- Junction par dial ka channel bhi matter karta hai.
- Har paar hue channel ka daam lagta hai, upar ek aur neeche doosra.
- Sirf wahi channels chahiye jo us junction ki koi taxiway use karti hai, aur junction 1 par `s`.

> **Note:** Do hisson me ghumane ka daam ek baar ghumane jitna hi hai, to steps jod sakte hain.

## Hal tak pahuncho

### Example 1: ek slow taxiway jo ghumana bachati hai

Dial 1 par hai, har channel ka daam 10. Junction 1 se 2 tak channel 9 ki 1 second wali aur channel 2 ki 30 second wali taxiway hai. Junction 2 se 3 channel 2 par hai. Pehla raasta 81 aur 71 leta hai, doosra 40 aur 1, to jawab 41 hai.

**Kyun ye example?** Isse dikhta hai ki junction par sabse jaldi pahunchna hamesha best nahi.

### Brute force

Har junction aur dial position ka time rakho aur baar baar relax karo. 30000 taxiways par ye bahut slow hai.

### Optimal

Har junction ki taxiways ke channels sort karo. Har ek ki ek state banao. Padosi states jodo: upar jaane ka daam gap guna `up`, neeche ka gap guna `down`. Taxiway dono siron par apne channel ki states jodti hai. Junction 1 par channel `s` se Dijkstra chalao. Junction `n` ki pehli pakki state hi jawab hai. States taxiways se lagbhag do guni hi hoti hain.

## Code likho

Input padho, `fastestTaxi` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:radio-dial-on-the-way-to-runwa-run]]

Time complexity O(m log m) hai aur extra space O(n + m) hai.

Aam galti: har junction ka sirf ek best time rakhna.

**Jab daam values ka difference ho, to sorted padosiyon ko jodo, har jodi ko nahi.**
