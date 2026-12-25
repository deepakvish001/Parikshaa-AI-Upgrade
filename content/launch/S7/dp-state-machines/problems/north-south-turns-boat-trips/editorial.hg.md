## Samasya

**Zyada se zyada k trips me, jo do grounds par baari baari chalte hain, sabse badi kamai nikalo.**

```text
Input       Output
4 2         14
5 -1 -1 9
0 0 7 2
```

Pehla trip north ka 5 leta hai. Ek harbour din ke baad doosra trip south me 7 aur 2 leta hai, total 14.

## Samasya samjho

- `north[i]` aur `south[i]` din `i` ki dono grounds ki kamai hain.
- Trip ka number uska ground tay karta hai.
- Do trips ke beech ek harbour din zaroori hai.

> **Note:** Ground apni marzi se nahi chun sakte. South ke liye pehle ek north trip karna padta hai, chhota hi sahi.

## Hal tak pahuncho

### Example 1: chhota trip jo raasta kholta hai

North 1 phir -9 hai, aur south 0, 0, 20. North chhodne par 0 milta hai, kyunki akela trip north jaata hai. 1 lekar, ek din aaram karke south jaane par 21.

**Kyun ye example?** Isse dikhta hai ki trip number state ka asli hissa hai.

### Brute force

Sea days ke saare sets aazmao aur baari se ground do. 2 ki power n sets hain.

### Optimal

Har `j` ke liye `sea[j]` rakho, trip `j` par rehte hue best, aur `home[j]`, `j` trips ke baad harbour me best. Aaj `sea[j]` chalta rehta hai ya `home[j-1]` se shuru hota hai, aur `j` wala ground judta hai. `home[j]` apni value rakhta hai ya kal ke `sea[j]` se aata hai. `j` ko `k` se 1 tak ulta update karne se kal ke values bachte hain.

## Code likho

Input padho, `bestSeasonCatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:north-south-turns-boat-trips-run]]

Time complexity O(n · k) hai aur extra space O(k) hai.

Aam galti: trip `j` ko `sea[j-1]` se shuru karna, jisse harbour din chhoot jaata hai.

**Jab runs ko number milta hai, to number state me jaata hai.**
