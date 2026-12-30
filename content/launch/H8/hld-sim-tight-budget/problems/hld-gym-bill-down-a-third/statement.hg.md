**Ek gym chain ka app bahut mehenga hai: uska design aise badlo ki bill ek tihaai kam ho aur har vaada phir bhi nibhe.** `trim(need)` likho. Wo naya design lautata hai. Agar ek bhi design aisa na ho jo paanchon zarooratein poori kare, to `None` lautao.

`need["now"]` aaj ka design hai. Wo neeche ke teeno vaade nibhata hai, par usme fizool kharch hai. Design me chaar poore number hain:

| Number | Range | Matlab |
|---|---|---|
| `busy_servers` | 1 se 500 | har din ke `busy_hours` ghanton me servers |
| `quiet_servers` | 1 se 500 | baaki ghanton me servers |
| `hot_days` | 0 se 365 | itne din tak ki progress photos fast disk par rehti hain |
| `backup_every` | 1 se 24 | ek full backup se agle tak ke ghante |

**Vaade**

- `door`: busy ghanton me `busy_servers` me se ek server band ho jaaye, tab bhi baaki servers har second `busy_rate` requests sambhaal lein, har ek `server_rps` ke 70% ya usse kam par. Quiet ghanton me yahi baat `quiet_servers` aur `quiet_rate` ke liye alag se sach ho.
- `photos`: `ages` ek list hai, `[days, percent]`. Un rows me se aakhri lo jinka `days` `hot_days` se zyada nahi hai. Uska percent batata hai ki kitne percent photo opens fast hain. Baaki opens slow hain, aur wo zyada se zyada `slow_percent` hon.
- `backups`: `backup_every` zyada se zyada `lose_hours` ho.

**Baaki zarooratein**

- `changes`: chaar me se zyada se zyada `max_changes` number `now` se alag hon.
- `cost`: naya bill `now` ke bill ke do tihaai se zyada na ho. Is do tihaai ko neeche poore rupaye tak round karte hain.

**Bill** 30 din ke mahine ka, rupayon me, in sab ka jod hai:

- servers: har server ke har ghante ke `server_hour`;
- photos: `kept_days` dinon ki photos rakhi jaati hain, har din ki `gb_a_day` GB. Sabse naye `hot_days` dinon ka har GB `hot_gb` ka hai, baaki dinon ka `cold_gb` ka. Agar `hot_days` `kept_days` se bada ho, to use `kept_days` hi maano;
- slow opens: `opens` ek mahine ke photo opens hain, hazaar me; har hazaar slow opens par `fetch` lagte hain;
- backups: `24 * backup_days / backup_every` ko upar round karo, itne backups rakhe jaate hain; har ek par `backup_price` lagta hai.

**Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, `need.server_rps`, uska `now` ek `Design` hai aur `ages` do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` aur `need.now` objects hain. `{ busy_servers, quiet_servers, hot_days, backup_every }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke hain, aur `Design` ke chaar numbers `busyServers`, `quietServers`, `hotDays`, `backupEvery` likhe jaate hain.
