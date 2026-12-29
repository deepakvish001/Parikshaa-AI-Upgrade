Ek rack me zyada se zyada `cap` steel plates aati hain, last in first out. `q` commands process karo:

- `put x`: plate `x` upar rakho. Jawab `OK`, ya `cap` plates pehle se hon to `FULL` (kuch nahi badalta);
- `take`: upar wali plate hatao aur uska number do, ya `EMPTY`;
- `top`: upar wali plate ka number bina hataaye do, ya `EMPTY`.

**Har command ka jawab print karo.**

Stack khud banao: size `cap` ka array `a` aur count `sz`, yaani top `a[sz - 1]`. `pushPlate(x)` (andar gayi to `true`, full ho to `false`), `popPlate()` (top hata kar lautaaye, ya `-1`) aur `topPlate()` (bina hataaye top, ya `-1`) likho. Python aur C me naam `push_plate`, `pop_plate` aur `top_plate` hain. Plate numbers kam se kam 1 hain, isliye `-1` kabhi asli plate nahi.
