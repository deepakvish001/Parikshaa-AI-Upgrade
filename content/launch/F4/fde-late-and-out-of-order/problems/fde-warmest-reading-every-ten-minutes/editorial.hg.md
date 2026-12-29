## Samasya

**Har kuch minutes ki ek row print karo, itni der se ki poori ho, aur do baar kabhi nahi.**

```text
Input
1
{"size": 10, "wait": 5, "ahead": 2, "messages": [{"id": "r1", "at": 103, "made": 103, "temp": 4}, {"id": "r2", "at": 112, "made": 112, "temp": 5}, {"id": "r3", "at": 113, "made": 108, "temp": 9}, {"id": "r4", "at": 116, "made": 116, "temp": 6}, {"id": "r5", "at": 118, "made": 104, "temp": 3}]}

Output
{"clock": [], "late": ["r5"], "open": [110], "rows": [{"count": 2, "start": 100, "warmest": 9}]}
```

Row 100, minute 110 par band nahi hoti. Wo tab tak rukti hai jab tak koi box 115 ya baad mein na naape. Isliye r3 ginta hai, aur r4 ke baad aane wala r5 nahi.

## Samasya samjho

- Reading ko uski row mein `made` daalta hai. `at` ka ek hi kaam hai: galat ghadi wala box pakadna.
- Row bina ek bhi reading ke band ho sakti hai. Uska message phir bhi late hai.
- `wait` inspector ke saath ek samjhauta hai: lamba matlab kam late readings, par page der se.

> **Note:** Late readings ki ginti customer ko har hafte dikhao. Wo badhe to `wait` chhota hai ya kisi ek truck ka network kamzor hai.

## Hal tak pahuncho

### Example 1: hostel ki warden jo khaane ki list band karti hai

10 minute ki lists, wait 5. 3 aur 14 par likhi parchiyan andar hain. 8 wali parchi abhi aati hai aur ginti hai, kyunki 14, 15 se kam hai. 15 wali parchi pehli list band kar deti hai, aur uske baad 9 wali late hai.

**Kyun ye example?** 15 par likhi parchi dikhati hai ki list ko baad ki parchi band karti hai, deewar ki ghadi nahi.

### Brute force

Har message ke liye pehle ke saare messages mein sabse naya `made` dhoondho, phir poori list se har row banao. Sahi hai par dheema, aur use saare messages ek saath chahiye.

### Optimal

Chalte chalte `newest` rakho. Kisi bhi `start` ke liye test `newest ≥ start + size + wait` bata deta hai ki row band hai, isliye band rows ki list nahi chahiye. Aakhri message ke baad wahi test rows ko poori aur open mein baant deta hai.

## Code likho

Input padho, `warmest_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + r log r) per case, for r rows hai aur extra space O(r) hai.

Aam galti: Har ghadi par bharosa. Agle saal par set ek box saari rows ek saath band kar deta hai, aur phir har achhi reading late hai.

**Ghadi ko events se chalne do, par pehle dekho ki wo ghadi sach ho sakti hai.**
