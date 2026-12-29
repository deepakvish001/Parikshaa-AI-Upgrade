Tumhe ek room ki `n` guard shifts di hain. **Solo duty** batao: wo time jab room me **theek ek** guard ho. Jab koi guard na ho, ya do ya zyada hon, wo nahi ginta.

Shift teen numbers `g l r` hai: guard number `g` minute `l` se minute `r` tak room me hai. Minute `l` ke dauraan wo wahan hai aur jis pal minute `r` shuru hota hai, ja chuka hai. Ek guard ki kai shifts ho sakti hain. Ek guard ki do shifts kabhi overlap nahi karti, par ek theek tab shuru ho sakti hai jab pichhli khatam ho.

Nikaalo:

- din ka **kul** solo time;
- **sabse zyada** solo time wala guard, aur wo time. Barabari ho to sabse chhota guard number lo. Solo time bilkul na ho to ye hissa `-1 0` hai;
- **sabse lamba solo stretch**: sabse lamba bina toota time jisme ek hi guard akela ho. Guard ki shift minute `x` par khatam ho aur usi ki agli shift minute `x` par shuru ho, to stretch chalta rehta hai. Guard `A` minute `x` par guard `B` ko duty de, to `A` ka stretch wahin khatam aur `B` ka naya shuru.

**Kul solo time, best guard, us guard ka solo time, aur sabse lamba solo stretch ek line me print karo.**

`soloDuty(shifts)` function likho (Python aur C me: `solo_duty`) jo ye chaar numbers lautaaye. `3 · 10^4` shifts ke liye time ke har tukde par har shift check karna bahut slow hai.
