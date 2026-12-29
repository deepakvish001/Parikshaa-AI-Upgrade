**College ki timetable site ka read path design karo: batao kitne app servers, kitna cache aur kitni database replicas kiraye par leni hain.** `plan(need)` likho. Wo `{"servers": s, "cache_gb": g, "replicas": r}` lautata hai, ya `None` jab koi design saari zarooratein poori na kare.

`need` ek dict hai: peak par har second `reads` aur `writes` aate hain. Simulator aise chalta hai:

- **App servers.** Saari requests `servers` me barabar bantti hain. Ek server har second `server_rps` requests le sakta hai.
- **Cache.** `hits` ek list hai, `[gb, percent]`, sizes badhte kram me. `g` GB ka cache us aakhri row ka percent jawab deta hai jiska `gb` `g` se zyada nahi hai. Pehli row `[0, 0]` hai.
- **Database.** Baaki reads replicas ke paas jaate hain, barabar bant kar. **Har replica saare writes bhi leti hai.** `0` replicas ho to akela primary writes aur ye reads dono leta hai. Ek database machine har second `db_rps` le sakti hai. Uska `busy = load / db_rps` hai.
- **Read time.** Cache se read `2` ms leta hai. Database se read `2 + db_ms / (1 - busy)` ms leta hai.

Design tab tikta hai jab ye chaaron sach hon:

- `servers`: kisi app server par `server_rps` ke 70% se zyada load na ho;
- `database`: `busy` zyada se zyada 80% ho;
- `read_time`: saare reads ka ausat zyada se zyada `limit_ms` ho;
- `cost`: `servers * server_price + g * gb_price + replicas * replica_price` zyada se zyada `budget` ho.

Ranges: `servers` 1 se 500, `cache_gb` 0 se 512, `replicas` 0 se 50, poore number. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.
