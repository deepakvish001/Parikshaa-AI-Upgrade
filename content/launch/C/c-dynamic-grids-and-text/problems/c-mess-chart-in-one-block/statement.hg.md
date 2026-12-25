School mess likhta hai ki sports team ke `c` players mein se har ek ne `r` dinon mein har din kitni rotiyan khaayi. Chart **ek hi block** mein `r * c` numbers ka hai: pehle din `0` poora, phir din `1` poora, aur aise hi aage.

**Ye chaar functions likho.**

- `int *make_chart(int r, int c)`: `r * c` numbers ka ek block, sab `0`.
- `int *cell(int *chart, int r, int c, int day, int player)`: block ke andar us din aur player ka address.
- `int day_total(const int *chart, int r, int c, int day)`: us din poori team ne kitni rotiyan khaayi.
- `int player_total(const int *chart, int r, int c, int player)`: us player ne saare dinon mein kitni khaayi.

Inke aas paas ka program likha hua hai. Wo `cell` ke bina block ko aage se peeche tak bharta hai, aur ek hi `free` se block free karta hai.
