## Samasya

**Wo sabse bada X nikalo jiske liye kisi shortest route ki kam se kam aadhi sadkon ka score X ya zyada ho.**

```text
Input       Output
4 5         9
1 2 1 9
2 4 1 2
1 3 1 5
3 4 1 6
1 4 3 100
```

Gaon 2 aur 3 wale dono routes ki lambai 2 hai. Gaon 2 wale me do me se ek sadak ka score 9 hai, jo pehle hi aadha hai.

## Samasya samjho

- Sirf sabse kam lambai wale routes chalte hain.
- Aadha sadkon me gina jaata hai aur upar round hota hai.
- `-1` tabhi jab route hi na ho.

> **Note:** Har mumkin jawab kisi shortest route wali sadak ka score hota hai.

## Hal tak pahuncho

### Example 1: lambai 10 ke do routes

Route A me paanch sadkein hain, scores 8, 8, 1, 1, 1. Route B me do sadkein hain, scores 3 aur 1. X = 8 par route A me 5 me se 2 acchi, kaafi nahi. X = 3 par route B me 2 me se 1, kaafi. Jawab 3 hai.

**Kyun ye example?** Zyada acchi sadkon wala route behtar nahi hai, kyunki uski sadkein bhi bahut zyada hain.

### Brute force

Saare shortest routes chalo aur har ek ke scores sort karo. Unki ginti exponential hai, to diamonds ki chain par fail.

### Optimal

Sadak gaon 1 se kisi shortest route par tabhi hoti hai jab `dist[u] + len = dist[v]`; aisi sadkein distance me aage jaati hain aur cycle nahi banati. X guess karo. Score kam se kam X wali sadak ko +1, warna −1 do. Route accha tabhi hai jab uska sum 0 ya zyada ho. To gaon n tak sabse bada sum lo, Dijkstra wale order me. Agar X chal gaya to har chhota X bhi chalega, isliye scores par binary search.

## Code likho

Input padho, `bestView` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:prettiest-among-the-shortest-p-run]]

Time complexity O(m · log m) hai aur extra space O(n + m) hai.

Aam galti: acchi sadkon ki ginti badhana, aur bhoolna ki buri sadkein bhi ginti hain.

**Median ka sawaal +1 aur −1 ke sum ka sawaal ban jaata hai.**
