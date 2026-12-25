## Samasya

**Har room ke liye wo samay jodo jab chalti tubes use room 1 se jodti hain.**

```text
Input     Output
4 3 10    10 6 2 1
1 2 0 6
2 3 4 9
3 4 5 7
```

Times 0, 4, 5, 6, 7, 9, 10 se chhe hisse bante hain. Room 4 sirf 5 se 6 wale hisse me juda hai, jab teeno tubes chalti hain, to uska total 1 hai.

## Samasya samjho

- Tube `l` se `r` tak chalti hai; lambai `r - l` hai.
- Har minute ek hi baar gina jaata hai, raaste kitne bhi hon.
- Room 1 ko hamesha `T` milta hai.

> **Note:** Links sirf `l` aur `r` values par badalte hain, to zyada se zyada `2m + 1` hisse hain.

## Hal tak pahuncho

### Example 1: ek root jo child ke judne se pehle aur baad me paata hai

Rooms 2 aur 3 ek group hain jiska root 2 hai, aur desk us group se 3 minute ke liye judta hai. Isse pehle root 2 ke paas desk ki ek purani mulaqat ke 4 minute the. Jab room 3 juda, uska base 4 tha. 3 minute ke baad root 2 ke paas 7 hain, to room 3 ko 7 - 4 = 3 milte hain.

**Kyun ye example?** Isse dikhta hai ki judte waqt ki value yaad rakhna kyun zaroori hai.

### Brute force

Har hisse me room 1 se search karo aur mile har room me lambai jodo. 50000 hisson aur hazaaron rooms wale groups ke saath ye kai sau million steps hai.

### Optimal

Times compress karo aur har tube ko uske hisse cover karne wale segment tree nodes par rakho. Tree par union by size wale union find ke saath chalo, path compression nahi. Leaf par hisse ki lambai sirf room 1 ke root me jodo. Group ke baaki members ko mat chhuo. Jab ek root doosre ke neeche latke, to parent ka total child ke base me rakho. Undo par child apne total me `parent total - base` jodta hai: theek utna jo saath rehte hue kamaaya gaya. Walk ke baad har room phir root hai aur uska total hi jawab hai.

## Code likho

Input padho, `deskMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:minutes-each-room-hears-the-de-run]]

Time complexity O(m log m log n + n) hai aur extra space O(n + m log m) hai.

Aam galti: undo par parent ka poora total jodna, jisme judne se pehle ke minute bhi aa jaate hain.

**Undo wale union find me poore group ko kuch dena ho to root ko do aur alag hote waqt hisaab karo.**
