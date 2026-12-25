## Samasya

**Signals ek crossing ke saare neighbours par gaadiyan jodte hain, roads khulti aur band hoti hain, aur har sawaal saare neighbours ka total poochta hai.**

```text
Input   Output
4 3 7   5
1 2     6
2 3     11
3 4
1 2 5
2 4
3 2
1 2 1
2 2
3 2
2 2
```

Pehle signal ke baad crossings 1 aur 3 par 5 gaadiyan hain, to crossing 4 ko 5 dikhti hain. Road 2 band hone par crossing 1 ko 1 aur milti hai aur crossing 2 ko 6 dikhti hain. Road 2 khulne par 6 + 5 = 11.

## Samasya samjho

- Gaadiyan wahin rehti hain, road band hone par bhi.
- Signal us waqt khuli roads use karta hai, aur sawaal bhi.
- Ek event 50000 crossings ko chhoo sakta hai, par itni badi crossings kam hi hain.

> **Note:** Crossing ko busy kaho agar uski 400 se zyada roads list me hain. Aisi zyada se zyada 250 hain, aur band roads se ye nahi badalta.

## Hal tak pahuncho

### Example 1: do busy crossings

Busy crossings A aur B ke beech 500 quiet crossings common hain. A har road par 3 gaadiyan bhejta hai. Hum sirf A ke liye 3 likhte hain. B ka sawaal ek baar me 3 · 500 = 1500 jodta hai. Agar A se quiet c ki road band ho, to c par 3 gaadiyan likhte hain aur common raaste 499 rehte hain.

**Kyun ye example?** Jawab 1500 hi rehta hai: note se 499 · 3 aur c par 3 asli gaadiyan.

### Brute force

Har event par saari khuli roads par chalo. 50000 roads wali ek crossing aur 70000 events ke saath ye 3.5 billion steps hain.

### Optimal

Busy crossing bheji hui gaadiyan note karti hai, quiet crossing unhe apne neighbours par jodti hai. Busy crossings ko hamesha asli gaadiyan milti hain, kyunki wo kam hain. Har crossing ke liye `ways` rakho, yaani uske aur har busy crossing ke beech ki quiet crossings ki ginti. Har busy crossing ke liye `held` rakho, yaani uske quiet neighbours par likhi gaadiyan. Sawaal `held` ya ek chhoti walk, notes guna `ways`, aur busy neighbours ko jodta hai. Busy crossing ki road band ho to pehle uska note quiet sire par asli gaadiyan banta hai, aur saare busy neighbours ka `held` badhta hai. Khulne par ulta hota hai.

## Code likho

Input padho, `carsAround` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cars-around-a-crossing-open-ro-run]]

Time complexity O((m + q) · √m) hai aur extra space O(n · √m) hai.

Aam galti: note ke asli banne par quiet sire ke aas paas ki doosri busy crossings ko bhool jaana.

**Size se sirf pooche gaye node ko nahi, beech wale node ko bhi baanto.**
