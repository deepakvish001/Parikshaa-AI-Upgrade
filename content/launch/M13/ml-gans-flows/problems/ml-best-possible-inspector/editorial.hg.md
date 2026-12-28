## Samasya

**Histograms ke har jode ke liye wo bharose nikalo jo inspector ka score sabse bada karein, wo score, aur dono ke beech ki doori.**

```text
Input   Output
1       0.750000 0.500000 0.000000
2 3     -0.908909 0.488562
3 1 0   0.500000 0.500000 0.500000
1 1 2   -1.386294 0.000000
1 1 2
2 2 4
```

Workshop 1 mein bin 1 mein asli prints ka 0.75 hai aur nakli ka 0.25, isliye sabse achha bharosa 0.75 / (0.75 + 0.25) = 0.75 hai.

## Samasya samjho

- Input mein ginti hai; har row ko uske apne total se divide karna hai.
- 0 hissa apne term ko hata deta hai, chahe logarithm minus infinity ho.
- Dono taraf khaali bin ko 0.5 milta hai aur wo score mein kuch nahi jodta.

> **Note:** Sabse achhe inspector ki value kabhi 0 se upar nahi hoti, aur kabhi -log 4 = -1.386294 se neeche nahi.

## Hal tak pahuncho

### Example 1: ink ke do bins

Asli ginti 9 aur 1, nakli ginti 2 aur 2. Hisse 0.9, 0.1 aur 0.5, 0.5 hain. Sabse achhe bharose 0.9 / 1.4 = 0.642857 aur 0.1 / 0.6 = 0.166667 hain. Value 0.9 log 0.642857 + 0.5 log 0.357143 + 0.1 log 0.166667 + 0.5 log 0.833333 = -1.182796 hai. Phir J = (1.386294 - 1.182796) / 2 = 0.101749 aur doori 0.318982 hai.

**Kyun ye example?** Totals alag hain, isliye ginti ko waise hi lagane se dono bins mein galat bharosa aata.

### Brute force

Bins par loop chalao, 0 hisse wale terms chhodo, aur definition ko term by term jodo. Ye sahi hai, aur neeche wale chhote raaste ko jaanchne ke kaam aata hai.

### Optimal

Har bin apne aap mein ek sawaal hai. `p log d + q log(1 - d)` ka slope `p/d - q/(1 - d)` hai, aur wo `d = p / (p + q)` par zero hota hai. Ise V mein wapas daalo: har logarithm J wale se `log 2` alag hai, aur hisson ka sum 2 hai, isliye `V = 2J - log 4`. Doori ke liye bins par doosri baar chalna nahi padta.

## Code likho

Input padho, `best_inspector` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(w K) hai aur extra space O(w K) hai.

Aam galti: `0 * log 0` ko chalne dena. NumPy `nan` deta hai, aur aisa ek bin poora sum bigaad deta hai.

**Sabse achhe critic ka score batata hai ki dono dher kitne door hain.**
