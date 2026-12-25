`n` gantry cranes ek seedhi rail par khadi hain jo position `0` se position `L` tak jaati hai. Crane `1` sabse baayen aur crane `n` sabse daayen hai, aur wo ek doosre ko kabhi paar nahi kar sakti. Width ki wajah se do padosi cranes ke beech hamesha **kam se kam `g` ki doori** honi chahiye. Crane `i` position `p[i]` se shuru karti hai.

Ek ke baad ek `q` commands aati hain:

- `1 i x`: driver crane `i` ko position `x` ki taraf le jaata hai. Raaste ki har crane aage **dhakel** di jaati hai, bas utni hi jitni gap `g` banaye rakhne ke liye chahiye, aur wo agli ko usi tarah dhakelti hai. Koi crane rail se bahar nahi ja sakti. To agar `x` kisi crane ko rail se bahar karne par majboor kare, to crane `i` `x` ke sabse paas wali us position par rukti hai jahan saari cranes abhi bhi fit hon.
- `2 i`: batao ki crane `i` ne ab tak **kul kitni doori** tay ki hai, chahe chalayi gayi ho ya dhakeli gayi ho.

Cranes jahan pahunchti hain wahin rehti hain. **Har type 2 command ka jawab print karo.**

Function `railCranes(g, L, positions, commands)` likho (Python aur C me: `rail_cranes`).
