Environment file ke texts ko asli values banao, aur har galat likhi setting ka naam batao.

Ek hospital ke log tumhare program ki settings haath se type karte hain. Environment mein sab kuch **text** hota hai: unhone `night_mode` mein `false` likha, aur program ne us text ko, jo khaali nahi hai, haan samjha.

**`read_env(rules, env)` likho.** `env` naam se text ka dict hai. `rules` dicts ki list hai, har setting ke liye ek, jisme `name` aur `type` hain. Pehle text ke dono siron ke spaces hatao. Phir:

- `whole`: sirf digits `0` se `9`, aur negative ho to aage ek `-`. Number `min` se `max` tak hona chahiye, dono allowed. Aise na likha ho to trouble `not_whole`, fit na ho to `out_of_range`.
- `yesno`: `true`, `yes`, `on`, `1` se `true`, aur `false`, `no`, `off`, `0` se `false`, capitals kaise bhi hon. Baaki kuch bhi trouble `not_yesno` hai.
- `choice`: `among` ke texts mein se ek, bilkul waisa hi likha hua, capitals bhi. Baaki kuch bhi trouble `not_allowed` hai.
- `list`: commas par kate hue hisse, har hisse ke aas paas ke spaces aur khaali hisson ke bina. Isme kabhi trouble nahi hota.

Jis setting ka naam `env` mein nahi hai, use chhod do, aur `env` ke jis naam ka rule nahi hai, use bhi.

**`{"values": …, "troubles": …}` return karo**: naam se sahi value ka dict, aur `rules` ke order mein `{"name": …, "what": …}` ki list.
