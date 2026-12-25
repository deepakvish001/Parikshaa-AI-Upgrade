## Samasya

**Kam se kam do rassiyon par pade alag points gino.**

```text
Input     Output
4         4
0 0 4 4
0 4 4 0
2 0 2 4
0 0 4 0
```

Rassi 1, 2 aur 3 `(2, 2)` share karti hain, wahan ek ghanti. Neeche wali rassi unse `(0, 0)`, `(2, 0)` aur `(4, 0)` par milti hai. Kul 4 ghantiyan.

## Samasya samjho

- Rassi me uske dono sire shaamil hain.
- Ek point se kitni bhi rassiyan guzrein, ghanti ek.
- Do rassiyan kabhi ek doosre ke upar nahi padti.

> **Note:** Milan point ke coordinates fraction ho sakte hain, jaise `(1.5, 0.5)`.

## Hal tak pahuncho

### Example 1: do rassiyan aur beech ka point

Rassi A `(0,0)` se `(4,2)` tak, rassi B `(0,2)` se `(4,0)` tak. Wo t = 1/2 par, yaani `(2, 1)` par kaatti hain. `(2, 1)` se teesri rassi do aur jodiyan jodegi par nayi ghanti nahi.

**Kyun ye example?** Isse dikhta hai ki jodiyon ki aur points ki ginti alag cheez hai.

### Brute force

Har jodi ka point nikaalo aur list me dhoondh kar jodo. Lakhon points ke saath ye dhoondhna bahut slow hai.

### Optimal

Har jodi me `den = cross(r, s)` lo. Zero ho to rassiyan sirf sire se sira mil sakti hain. Warna `t` aur `u` ko bina divide kiye 0 aur `den` se compare karo. Point `((px·den + rx·t)/den, (py·den + ry·t)/den)` hai. Teeno numbers ko gcd se divide karo aur `den` positive rakho: ab barabar points ke triples barabar hain. Set me daalo, ya sort karke repeats hatao.

## Code likho

Input padho, `countBells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bells-where-lantern-ropes-meet-run]]

Time complexity O(n^2 log C) hai aur extra space O(n^2) hai.

Aam galti: floating coordinates rakhna. Do alag points 0.00000001 se bhi kam door ho sakte hain.

**Reduced fraction point ka pakka naam hai.**
