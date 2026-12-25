## Samasya

**Ghadi ke gol me lagataar minutes ki sabse badi ginti batao jisme koi jaanwar nahi sota.**

```text
Input   Output
3 100   50
10 20
50 60
15 30
```

Neend 10 se 29 aur 50 se 59 tak hai. Khaali hisse 20 minutes (30 se 49) aur 50 minutes (60 se midnight paar 9 tak) ke hain.

## Samasya samjho

- Neend me start minute shaamil hai, end minute nahi.
- `b < a` ka matlab midnight paar karti hai.
- Har din same hai, isliye din ek gola hai.

> **Note:** Pehli neend se pehle wala aur aakhri ke baad wala gap ek hi hissa hai.

## Hal tak pahuncho

### Example 1: ek lambi neend aur uske andar ek chhoti

T = 60 lo, neend 5 se 40 aur 10 se 15. Sort ke baad doosri neend ke baad bhi sabse door end 40 hai. 40 se midnight paar 5 tak ka gap 25 minutes hai.

**Kyun ye example?** Aakhri neend ka end, 15, lete to 50 ka galat gap aata.

### Brute force

Har minute mark karo aur do din me sabse lambi khaali line gino. T ek billion tak hai, to ye bahut slow hai.

### Optimal

Wrap hone wali neend ko `[a, T)` aur `[0, b)` me kaato. Saare tukde start se sort karo. Unpar chalo aur `reach`, ab tak ka sabse door end, rakho. Positive `start - reach` ek shaant hissa hai. Aakhir me gole wala gap jodo: `first start + T - reach`. Tukde sab dhak len to har gap 0 ya kam hai aur jawab 0.

## Code likho

Input padho, `longestAwake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quiet-hour-for-zoo-photographe-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Din ke do siron ko jodna bhool jaana.

**Gole par ek jagah se kaato, phir dono sire wapas jodo.**
