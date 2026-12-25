## Samasya

**Sabse ameer voyage, uske sabse kam lanes aur kitne voyages dono paate hain, batao.**

```text
Input   Output
4 5     7 2 2
1 2 3
1 3 3
2 4 4
3 4 4
1 4 5
```

Port 2 aur 3 se jaane wale dono routes 2 lanes me 7 kamate hain, to count 2 hai.

## Samasya samjho

- Lanes one-way hain aur cycle nahi.
- Coins negative ho sakte hain, to lamba route hamesha bura ya achha nahi.
- Parallel lanes alag voyages banati hain.

> **Note:** Port numbers lane ki disha ke saath badhte nahi, to 1 se n tak seedha loop nahi chalega.

## Hal tak pahuncho

### Example 1: shortcut banaam lamba raasta

Lanes 1 se 2 me 2 coins, 2 se 3 me 2, aur 1 se 3 me 4 lo. Dono routes 4 kamate hain. Seedhe me 1 lane, doosre me 2. Jawab 4 1 1.

**Kyun ye example?** Barabar coins aur alag length doosra niyam test karte hain.

### Brute force

Port 1 se har route chalo aur best rakho. Chhote chunav ki chain me routes exponential hote hain.

### Optimal

Ports ko aise order me lo ki har aane wali lane pehle ho: bina aane wali lane wale ports se shuru karo, aur aakhri lane khatam hote hi port ko release karo. Har port ke liye sabse zyada coins, uske sabse kam lanes aur routes ki ginti rakho. Har lane apne aakhri port ko naya triple deti hai. Behtar ho to replace, barabar ho to counts jodo. Jahan port 1 pahunch nahi sakta wo kuch aage nahi bhejte.

## Code likho

Input padho, `bestVoyages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trade-lanes-richest-shortest-r-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: har port ko zero coins se shuru karna, jisse wo routes ban jaate hain jo port 1 se shuru nahi hote.

**Bina cycle wale graph me topological order ka ek pass best aur count dono le jaata hai.**
