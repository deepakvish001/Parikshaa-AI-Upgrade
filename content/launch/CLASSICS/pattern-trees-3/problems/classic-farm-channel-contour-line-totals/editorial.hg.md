## Samasya

**Har contour line ke pumps ke crates jodo aur totals line 0 se neeche ki taraf print karo.**

```text
Input   Output
6       3
5 2 3   13 10 2
3 4 5
8 6 0
2 0 0
6 0 0
1 0 0
```

Pump 1 aur 3 right channel se jude hain, to dono line 0 par hain aur total 13 hai. Pump 2, 5 aur 6 line 1 par hain, total 10. Pump 4 line 2 par hai, total 2.

## Samasya samjho

- Right channel se line number wahi rehta hai aur left channel se 1 badhta hai.
- Pump ki line pump 1 se wahan tak ke left channels ki ginti hai.
- Lines ke beech gap nahi hota: line 2 tak pahunchne ke liye paani line 1 se guzarta hai.

> **Note:** Pump numbers kisi bhi kram me ho sakte hain, to 1 se n tak ka seedha loop parent ko pehle nahi dekhta.

## Hal tak pahuncho

### Example 1: do mod wala ek chhota khet

4 pumps lo. Pump 1 par 2 crates hain aur left channel pump 2 ko jaata hai. Pump 2 par 5 crates hain aur right channel pump 3 ko, jis par 4 crates hain. Pump 3 ka left channel pump 4 ko jaata hai, jis par 1 crate hai. Line 0 ka total 2, line 1 ka 5 + 4 = 9 aur line 2 ka 1 hai.

**Kyun ye example?** Pump 2 aur 3 alag gehrai par hain par ek hi line par, to gehrai line number nahi hoti.

### Brute force

Har pump se pump 1 tak upar chalo aur left mod gino. Channels ek lamba raasta banayein to 40000 pumps par ye karib 800 million steps hain.

### Optimal

Intezaar wale pumps ka stack rakho, line numbers ke saath, shuru me pump 1 line 0. Ek nikalo aur right channels par aakhir tak chalo, har pump ko usi line me jodo. Raaste ka har left channel line + 1 ke saath stack par jaata hai. Har pump ek hi baar chhua jaata hai.

## Code likho

Input padho, `lineTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-farm-channel-contour-l-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: totals ko 32-bit type me rakhna. 40000 hisse, har ek me das lakh crates, matlab 40 billion.

**Line number chalte waqt saath chalta hai: right par wahi, left par ek zyada.**
