## Samasya

**Aisi bookings chuno jo ek ke baad ek ho sakein aur sabse zyada paisa dein.**

```text
Input          Output
4              160
0 0 5 4 50
6 9 10 9 100
10 9 12 8 60
7 3 9 5 30
```

Booking 2 phir booking 3 se 160 banta hai. Booking 1 booking 2 ke liye bahut door khatam hoti hai.

## Samasya samjho

- Khaali drive me har kilometre ka 1 minute lagta hai.
- Driver kahin se bhi shuru karta hai, to pehli booking free me chun sakta hai.
- Ride khud kam se kam apni doori jitna time leti hai.

> **Note:** Theek start minute par pahunchna time par hai.

## Hal tak pahuncho

### Example 1: chain banaam ek bada fare

Booking A mark 0 se 0 par, mark 2 par 3 baje. B mark 3 par 5 se mark 3 par 6 tak. C mark 9 par 4 se mark 9 par 8 tak. A se B ke liye 2 minutes me 1 km, theek. A se C ke liye 1 minute me 7 km, namumkin.

**Kyun ye example?** Isse dikhta hai ki time aur doori dono kram tay karte hain.

### Brute force

Start se sort karke har booking ke liye har pichhli try karo. Ye karib 300 million checks hain.

### Optimal

Bars `time − mark` aur `time + mark` ki do saadi comparisons me toot jaate hain. Yaani booking i, j se pehle aa sakti hai jab uske end ki dono values j ke start se badi na hon. Saare starts aur ends ek list me daalo, pehli value se, phir doosri se sorted, poore tie par end pehle. Start Fenwick tree se apni doosri value tak ka best total poochta hai. End apna total wahan likhta hai.

## Code likho

Input padho, `bestEarnings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:taxi-bookings-along-the-airpor-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf `s_j ≥ e_i` check karna aur drive bhool jaana.

**Bars wali doori aksar do saade orders ban jaati hai jinhe sweep kar sakte ho.**
