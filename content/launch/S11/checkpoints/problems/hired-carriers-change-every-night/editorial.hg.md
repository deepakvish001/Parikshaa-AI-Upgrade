## Samasya

**Har raat ke offers ke liye station 1 se station n tak zyada se zyada boxes nikaalo.**

```text
Input     Output
4 3 2 3   13
1 2 10    3
3 4 10    20
2 3 3
2 4
1 3
4 6
0 0
100 100
```

Pehli raat sabse sasta cut stations 1 aur 2 ko farm side rakhta hai aur 3 + 4 + 6 = 13 ka hai.

## Samasya samjho

- Apne links kabhi nahi badalte.
- Raaton ke beech sirf 6 tak capacities alag hoti hain.
- Cut ka kharcha uske apne links plus use paar karne wale kiraye ke links ke offers hain.

> **Note:** Graph fix hai, aur raatein 20000 hain.

## Hal tak pahuncho

### Example 1: ek kiraye wala shortcut

Apne links 1-2 (7) aur 2-3 (2), ek kiraye wala link 2-3. Station 1 ke baad wala cut 7 ka hai aur koi kiraye wala link nahi kaatta. Station 3 se pehle wala cut 2 plus offer x hai. To jawab min(7, 2 + x) hai.

**Kyun ye example?** Poora network do numbers ban gaya jo raat par depend nahi karte.

### Brute force

Har raat stations ka har split try karo, jo 100 stations par namumkin hai. 20000 raaton me har ek ka flow bhi bahut slow hai.

### Optimal

Jawab minimum cut hai. Cuts ko is hisaab se baanto ki wo kiraye wale links ka kaunsa set kaatte hain. Set S ke liye S ke bahar wale links unlimited karo aur S wale hata do, phir ek maximum flow chalao. Wo un cuts ka sabse sasta fixed kharcha deta hai jo sirf S wale links kaatte hain. Kisi raat, sab S par us value plus S ke offers ka minimum bilkul sahi hai: koi term asli cut se neeche nahi, aur asli cut ka apna set use paa leta hai. Kul zyada se zyada 64 flows.

## Code likho

Input padho, `fishPerNight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hired-carriers-change-every-ni-run]]

Time complexity O(2^k · flow + q · 2^k) hai aur extra space O(n + m + 2^k) hai.

Aam galti: Sirf wo cuts dekhna jo koi kiraye wala link na kaatein ya saare kaatein. Sasta cut aksar unme se kuch hi kaatta hai.

**Jab kam capacities badalti hon, to unke har subset ke liye ek cut value pehle se nikaal lo.**
