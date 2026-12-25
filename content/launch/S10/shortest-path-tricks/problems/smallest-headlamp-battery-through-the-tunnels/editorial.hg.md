## Samasya

**Wo sabse chhoti battery nikalo jisse Farida `T` minute ke andar junction n pahunch jaaye.**

```text
Input     Output
5 5 14    6
3 2 3 4
1 2 6
2 5 6
1 3 5
3 4 5
4 5 5
```

B = 5 par rooms 3 aur 4 wali walk 15 minute leti hai, jo 14 se zyada hai. B = 6 par room 2 wali walk 12 minute leti hai.

## Samasya samjho

- Battery do charging ke beech ke har hisse ko limit karti hai; `T` poori walk ko.
- Sirf charging rooms bharte hain. Baaki junctions kuch nahi badalte.
- Jab anant battery se bhi der ho jaaye to jawab `-1` hai.

> **Note:** Badi battery kabhi nuksan nahi karti, isliye kaam karne wali B ki values ek lagatar range hain.

## Hal tak pahuncho

### Example 1: ek side trip

Tunnels 1-2 aur 2-3 5 minute ki lo, aur junction 4 par ek room jo 2 se 1 minute door hai. `T = 100` par wo 1, 2, 4, 2, 3 jaati hai. Hisse 6 aur 6 hain, to B = 6 kaafi hai, aur walk 12 minute leti hai. `T = 10` par side trip fit nahi hota, aur B 10 hona chahiye.

**Kyun ye example?** Ek hi map se do jawab. Hissa aur kul time dono matter karte hain.

### Brute force

B ka andaza lo aur (junction, bachi battery) par search karo. Ek junction par hazaron alag roshni ke saath pahunch sakte hain, to bade map par har andaza bahut slow hai.

### Optimal

Walk hisson ki chain hai, har hissa ek stop (junction 1, n ya room) se agle stop tak. Har hisse ko un stops ke beech ke shortest path se badal sakte hain: battery bhi kam, time bhi kam. To ye distances ek baar nikalo, har stop se ek Dijkstra. Andaze wale B ke liye B tak length wale links rakho aur zyada se zyada 202 stops ke graph par 1 se n ka shortest path nikalo; length `T` tak ho to B chalega. Jawab hamesha nikali hui distances me se ek hota hai, to unpar binary search karo.

## Code likho

Input padho, `smallestBattery` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-headlamp-battery-thro-run]]

Time complexity O(k · m log n + k² log k) hai aur extra space O(n + m + k²) hai.

Aam galti: shortest walk le kar uska sabse lamba hissa padhna. Lambi walk zyada rooms se guzar sakti hai.

**Graph ko un jagahon tak chhota karo jahan state reset hoti hai, phir capacity par binary search.**
