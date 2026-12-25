Ek field vet ko `n` gaayon ko tika lagana hai. Wo ek gol shed me khadi hain: gaay `i`, gaay `i - 1` aur gaay `i + 1` ke beech hai, aur gaay `n`, gaay `1` ke bagal me hai. Vet ek baar me ek gaay ko tika lagati hai, **jis kram me wo chahe**.

Gaay `i` ko aam taur par `t_i` minute lagte hain. Padosi ko sui lag chuki ho to gaay ghabra jaati hai:

- agar uska left padosi (gaay `i - 1`) ho chuka hai, to gaay `i` ko `l_i` minute aur lagte hain;
- agar uska right padosi (gaay `i + 1`) ho chuka hai, to gaay `i` ko `r_i` minute aur lagte hain.

Dono padosi ho chuke hon to dono extra jud-te hain. Gaay `1` ka left padosi gaay `n` hai, aur gaay `n` ka right padosi gaay `1`.

**Saari gaayon ko tika lagane ke liye sabse kam total minute batao.**

Function `leastMinutes(t, l, r)` likho (Python aur C me: `least_minutes`).
