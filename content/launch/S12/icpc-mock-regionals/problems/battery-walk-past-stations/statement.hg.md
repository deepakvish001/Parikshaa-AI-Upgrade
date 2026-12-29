**`n` stations ki line par `q` events sambhalo. Type `2` ke har event ke liye robot ka aakhri charge batao, ya `-s` agar wo station `s` par ruk jaata hai.**

- Battery me zyada se zyada `C` units aate hain.
- Station `i` paar karne par charge `a_i` se badalta hai. Naya charge `min(charge + a_i, C)` hota hai.
- Agar ye `0` se kam ho, to robot **usi station par ruk jaata hai**. Theek `0` charge chalta hai.

Events:

- `1 i v`: station `i` ki value `v` ho jaati hai;
- `2 l r x`: `x` charge wala robot stations `l, l+1, …, r` ko isi kram me paar karta hai. **Agar wo saare paar kar le, to uska aakhri charge batao. Warna `-s` batao, jahan `s` wo station hai jahan wo rukta hai.**

Har robot naya hota hai: walk se koi station nahi badalta. Function `walkStations` likho (Python aur C me: `walk_stations`) jo type `2` events ke jawab lautaye.
