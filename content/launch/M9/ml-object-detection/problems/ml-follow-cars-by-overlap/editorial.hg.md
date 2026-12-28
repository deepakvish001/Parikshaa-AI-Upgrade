## Samasya

**Har photo ke boxes ko overlap se zinda tracks ke saath jodo, aur har box ke liye track number batao.**

```text
Input       Output
1           0 0
4 0.3 1 2   2 1
2           1
0 0 4 2     2 0
10 0 14 2
2
11 0 15 2
1 0 5 2
1
2 0 6 2
2
12 0 16 2
20 0 24 2
```

Photo 2 ke dono box ek unit khiske hain, isliye purani jagah se 10 mein se 6 unit share karte hain. Boxes ka kram badla, par numbers cars ke saath chale.

## Samasya samjho

- Number un tracks ko bhi milta hai jo abhi pakke nahi, isliye report mein number kood sakta hai.
- Intezaar wale track ke paas purana box aur saare hits rehte hain.
- Ek box zyada se zyada ek track se judta hai.

> **Note:** Line asal mein speed ka vaada hai. Car do photos ke beech line ki chhoot se zyada chale to use naya number milta hai.

## Hal tak pahuncho

### Example 1: do track, ek box

Track 1 ka box se overlap 0.33 hai, track 2 ka 0.82. Sabse achha pair track 2 ka hai, isliye track 1 ye photo chookta hai. Track 1 ko pehle chunne dete to dono cars badal jaati.

**Kyun ye example?** Isse dikhta hai ki poori table ka sabse bada overlap pehle aata hai, pehli row ka sabse achha nahi.

### Brute force

Har pair likho, overlap aur tie ke niyam se sort karo, aur list par neeche chalo. Sahi hai; bheed wali photo mein Python loops mehnge padte hain.

### Optimal

Tracks ko number ke kram mein arrays mein rakho; naye tracks ant mein judte hain, isliye kram apne aap bana rehta hai. Overlap ki table broadcasting se banao. Argmax row dar row padhta hai, isliye tie par chhota track number aur phir chhota box index deta hai. Wo row aur column mitao, aur tab tak dohrao jab tak sabse achha line se neeche na aa jaye. Phir umar, khatam, naye, report.

## Code likho

Input padho, `follow_cars` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sum over photos of tracks times boxes times links) hai aur extra space O(tracks times boxes) hai.

Aam galti: `missed` ke `max_age` tak pahunchte hi track khatam kar dena. Wo tabhi khatam hota hai jab usse aage nikle.

**Sabse achha pair pehle, chhupe hue ke liye sabr, aur baaki ko naya number.**
