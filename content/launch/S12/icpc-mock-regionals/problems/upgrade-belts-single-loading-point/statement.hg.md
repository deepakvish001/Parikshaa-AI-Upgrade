Ek factory me `n` stations aur `m` conveyor belts hain. Belt `j` boxes **sirf station `u_j` se station `v_j` tak** le jaati hai, aur uski motor ki rating `w_j` hai.

Tum `P` power ka ek controller khareed sakte ho. Usse `w_j ≤ P` wali **har** belt dono directions me chal sakti hai. `P = 0` ka matlab hai kuch nahi khareeda.

Koi station **achha loading point** hai agar wahan rakha box, kitni bhi belts se, har station tak bheja ja sake.

**Wo sabse chhota `P` batao jisme kam se kam ek achha loading point ho, aur us `P` par kitne stations achhe loading points hain.** Agar koi `P` kaafi nahi, to `-1` print karo.

Function `cheapestPower(n, belts)` likho (Python aur C me: `cheapest_power`) jo `P` aur ginti lautaye, ya jawab na ho to `-1` aur `0`.
