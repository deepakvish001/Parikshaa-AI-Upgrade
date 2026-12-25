## Samasya

**Tay beat wale shuttles se terminal par sabse pehla minute nikaalo.**

```text
Input   Output
4 2     11
10 3
1 2 4
5 20
7 3
2 3 4
2 2
```

Route 1 guest ko minute 5 par stop 2 pahunchati hai. Route 2 stop 2 se minutes 0, 7, 14 par guzarti hai, to 7 par nikal kar 11 par stop 4.

## Samasya samjho

- Jaldi pahunchna kabhi bura nahi, kyunki wait kar sakte ho.
- Shuttle i-we stop se `o + m·p` par guzarta hai, m 0 se shuru.
- Minutes 32 bits se bade ho sakte hain.

> **Note:** Kisi stop par uske offset se pehle koi shuttle nahi aata, kyunki minute 0 se pehle koi nikla hi nahi.

## Hal tak pahuncho

### Example 1: ek route jise chhodna faayde ka hai

Route A 1, 2, 3 jaati hai, period 20, legs 3 aur 30. Route B 2, 3 jaati hai, period 10, leg 4. Tum minute 3 par stop 2 par ho. Baithe rahe to 33. Route B 10 par nikalti hai aur 14 deti hai.

**Kyun ye example?** Isse dikhta hai ki baithe rehna aur badalna dono mumkin hone chahiye.

### Brute force

Saari routes par baar-baar chalo jab tak kuch behtar na ho. Lambi route me bahut sweeps lag sakte hain.

### Optimal

Stop par chhota time hi kaam ka hai, to Dijkstra chalta hai. Har route ki har jagah ka ek node jodo, matlab us shuttle me wahan baithe ho. Stop se agla shuttle pakdo: `o + ceil((t-o)/p)·p`, `o` se kam kabhi nahi. On-board node se free me utro ya ek leg aage jao.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:airport-shuttles-that-leave-on-run]]

Time complexity O((n + L) log(n + L)) hai aur extra space O(n + L) hai.

Aam galti: time ko p ke multiple tak round karna aur offset o bhool jaana.

**Jab baithe rehna aur badalna alag cost ke hon, to unhe alag states do.**
