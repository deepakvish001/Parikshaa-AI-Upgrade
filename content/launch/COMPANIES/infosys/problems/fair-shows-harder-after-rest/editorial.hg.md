## Samasya

**Wo shows chuno jinki difficulty ek band me badhe aur beech me aaram ho, aur sabse zyada coins batao.**

```text
Input     Output
5 1 3 1   15
2 5
3 8
4 4
5 7
7 2
```

Show 2 se 8 coins aur show 4 se 7 milte hain. Show 4, show 2 ke baad aa sakta hai kyunki difficulty 2 badhti hai aur show 3 beech me hai. Koi aur plan 15 se zyada nahi deta.

## Samasya samjho

- Tumhare plan me padosi shows ki difficulty ka farak `L` se `H` tak hona chahiye.
- Do chune shows ke beech list ke kam se kam `G` shows chhootne chahiye.
- Akela ek show hamesha allowed hai.

> **Note:** Dono niyam sirf pichhle chune show ke baare me hain, to plan ko uske aakhri show se pehchaan sakte hain.

## Hal tak pahuncho

### Example 1: ek show ka aaram

`L` = 1, `H` = 1, `G` = 1 aur shows (1, 3), (2, 50), (2, 4) lo. Show 2, show 1 ke baad nahi aa sakta kyunki beech me koi show nahi. Show 3, show 1 ke baad aa sakta hai aur 3 + 4 = 7 deta hai. Jawab 50 hai.

**Kyun ye example?** Isse dikhta hai ki aaram ka niyam us padosi ko rok deta hai jo waise fit ho jaata.

### Brute force

Har show ke liye pehle ke har show ko check karo. 50000 shows me ye karib 1.25 billion checks hain.

### Optimal

`best[i]` rakho: show `i` par khatam hone wale plan ke sabse zyada coins. Ye `c[i]` plus sabse bada `best[j]` hai jahan `j ≤ i - G - 1` aur `d[j]`, `[d[i] - H, d[i] - L]` me ho. Left se right chalo. Show `i` se pehle show `i - G - 1` ko sorted difficulty wale max segment tree me daalo. Phir ek range maximum `i` ka jawab deta hai.

## Code likho

Input padho, `maxCoins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-shows-harder-after-rest-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: show calculate hote hi tree me daal dena, jisse aaram bhool jaata hai. Total ke liye 64 bit chahiye.

**Positions ke gap ke liye insertion der se karo, aur values ke band ko tree sambhale.**
