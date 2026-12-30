**Ek bank ki passbook ka doosra region aise design karo ki list ka har disaster apni limits me rahe.** `plan(need)` likho. Wo `{"standby": n, "sync": y, "ship_min": s, "snap_h": g}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

- `standby`: doosre region me chalu rakhe gaye servers. Passbook ke liye wahan kul `servers` servers chahiye; jo kam hain, yaani `max(0, servers - n)`, wo ek ke baad ek start hote hain, har ek `start_min` minute me.
- `sync`: entries ka log doosre region me store hota hai, wahan koi server na chal raha ho tab bhi. `1` ho to har entry store hone tak rukti hai; tab `ship_min` ka koi asar nahi, par wo range me hona chahiye. `0` ho to log har `ship_min` minute me bheja jaata hai aur `send_min` minute leta hai.
- `snap_h`: do snapshots ke beech ke ghante.

`disasters` me har ek ka ek `kind` aur `minutes` hai. `loss` = kitne minute ki entries khoyi, `back` = kitne minute bank band raha:

| `kind` | loss | back |
|---|---|---|
| `region`: bank ka pehla region band ho gaya, `minutes` baad pata chala | `sync` 1 ho to `0`, warna `s + send_min` | `minutes` + kam servers start karne ka samay + `prepare` |
| `garbled`: kharab program ne saari copies bigaad di, `minutes` baad pata chala | `60 * g + minutes` | `minutes + load_min` |
| `link`: regions ke beech ki line `minutes` tak kati rahi | `0` | `sync` 1 ho to `minutes`, warna `0` |

`prepare` standby par nirbhar hai:

- `n = 0`: snapshot load karo aur uske baad ka log replay karo: `load_min + 60 * g / replay`;
- `n ≥ 1`, `sync` 0: aakhri shipment replay karo: `s / replay`;
- `n ≥ 1`, `sync` 1: `0`.

Design tab tikta hai jab ye chaaron sach hon:

- `loss`: har disaster me loss uske `loss_min` se zyada na ho;
- `back`: har disaster me samay uske `back_min` se zyada na ho;
- `entry`: `own_ms`, aur `sync` 1 ho to saath me `trip_ms`, zyada se zyada `limit_ms` ho;
- `cost`: `n * server_price + (24 / g) * snap_price`, aur `sync` 1 ho to `sync_price` ya `sync` 0 ho to `(1440 / s) * ship_price`, milakar zyada se zyada `budget` ho.

Kuch round nahi hota. Ranges, poore number: `standby` 0 se 12, `sync` 0 ya 1, `ship_min` 1 se 60, `snap_h` 1 se 48. **Jo bhi design tikta hai wo sahi hai.** Har design aazmana bahut dheema hai. Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.send_min`. `disasters` `Disaster` ki list hai, jisme `kind`, `minutes`, `loss_min` aur `back_min` hain.
- Java aur C++: `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++). Wahan bhi `sync` `0` ya `1` hai.
- JavaScript: `need` ek object hai. `{ standby, sync, ship_min, snap_h }` ya `null` lautao; `sync` `0` ya `1` hai, `true` nahi.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `ship_min` aur `snap_h` ke naam `shipMin` aur `snapH` hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
