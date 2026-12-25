## Samasya

**`w` readings ke kitne hisse `d` ke spread ke andar rehte hain, aur pehla kahan se shuru hota hai?**

```text
Input            Output
1                1 1
5 3 2
10 11 12 20 21
```

Teen readings ka sirf pehla hissa 2 daswe hisson ke andar rehta hai, isliye count 1 aur wo minute 1 se shuru.

## Samasya samjho

- Hisse overlap karte hain: `n - w + 1` tak har minute se ek shuru hota hai.
- Spread poore hisse ka maximum minus minimum hai.
- Spread `d` ke barabar ho to bhi gina jaata hai.

> **Note:** sirf do sire wali readings se beech ka kuch pata nahi chalta.

## Hal tak pahuncho

### Example 1: hisse ke andar ek jhatka

Readings `4 5 9 5 6` lo, `w = 3` aur `d = 2`. Hisse hain `4 5 9`, `5 9 5` aur `9 5 6`, spreads 5, 4 aur 4. Koi steady nahi, to output `0 -1`, jabki `5 9 5` ek hi value se shuru aur khatam hota hai.

**Kyun ye example?** ye dikhata hai ki hisse ka beech maayne rakhta hai.

### Brute force

Loop mein har hissa slice karo aur uspar `max` aur `min` lagao. Ye sahi hai, par Python loop hazaaron baar chalta hai aur har baar 200 tak values dekhta hai.

### Optimal

`sliding_window_view(temps, w)` array ko `n - w + 1` rows aur `w` values wali table ki tarah dikhata hai, data copy kiye bina. `max(axis=1)` aur `min(axis=1)` lo, ghatao aur `d` se compare karo. `np.flatnonzero` steady rows ki list deta hai: uska size count hai aur pehla item plus 1 start minute.

## Code likho

Input padho, `steady_stretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · w) hai aur extra space O(n) hai.

Aam galti: sirf `n - w` rows banana, ya `< d` check karna.

**Jab fixed size ki har window dekhni ho, array ko windows ki table ki tarah dekho.**
