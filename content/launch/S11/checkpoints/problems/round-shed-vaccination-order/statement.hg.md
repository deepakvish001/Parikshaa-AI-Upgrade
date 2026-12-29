`n` gaayon ko apni pasand ke kisi bhi kram me tika lagane ke sabse kam total minute batao.

- Gaayein gol shed me hain: gaay `i`, gaay `i - 1` aur `i + 1` ke beech, aur gaay `n`, gaay `1` ke bagal me.
- Ek baar me ek gaay. Gaay `i` ko aam taur par `t_i` minute lagte hain.
- Left padosi (gaay `i - 1`) ho chuka ho to gaay `i` ko `l_i` minute aur lagte hain.
- Right padosi (gaay `i + 1`) ho chuka ho to `r_i` minute aur.
- Dono padosi ho chuke hon to dono extra judte hain.

Gaay `1` ka left padosi gaay `n` hai, aur gaay `n` ka right padosi gaay `1`.

Function `leastMinutes(t, l, r)` likho (Python aur C me: `least_minutes`). **Sabse chhota total return karo.**
