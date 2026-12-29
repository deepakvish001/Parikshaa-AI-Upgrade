Nagercoil ke ek hospital mein Ms. Devika tumhare program ki settings environment file mein haath se type karti hain. Pichhle hafte unhone `night_mode` mein `false` likha, aur dopahar mein screens dark ho gayin: environment mein sab kuch **text** hota hai, aur text `false` khaali nahi hai, isliye tumhare program ne use haan samjha. Ek baar unhone `1_500` likha aur ek baar `15 sec`, aur kisi ne unhe bataya nahi.

**`read_env(rules, env)` likho.** `env` naam se text ka dict hai. `rules` dicts ki list hai, har setting ke liye ek, jisme `name` aur `type` hain. Pehle text ke dono siron ke spaces hatao. Phir:

- `whole`: sirf digits `0` se `9`, aur negative ho to aage ek `-`. Value wahi number hai, aur wo `min` se `max` tak hona chahiye, dono allowed. Aise na likha ho to trouble `not_whole`, number fit na ho to trouble `out_of_range`.
- `yesno`: `true`, `yes`, `on`, `1` se `true`, aur `false`, `no`, `off`, `0` se `false`. Capital letters se fark nahi padta. Baaki kuch bhi trouble `not_yesno` hai.
- `choice`: `among` ke texts mein se ek, bilkul waisa hi likha hua, capitals bhi. Baaki kuch bhi trouble `not_allowed` hai.
- `list`: commas par kate hue hisse, har hisse ke aas paas ke spaces ke bina, aur khaali hisson ke bina. Isme kabhi trouble nahi hota.

Jis setting ka naam `env` mein nahi hai use chhod do: uska dhyaan doosra check rakhta hai. `env` ke jin naamon ka rule nahi hai, unhe bhi chhod do.

`{"values": …, "troubles": …}` return karo: naam se sahi value ka dict, aur `rules` ke order mein `{"name": …, "what": …}` ki list.
