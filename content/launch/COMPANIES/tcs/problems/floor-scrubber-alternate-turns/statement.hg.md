Ek machine `r` rows aur `c` columns ke grid par kaam karti hai; cell khali `.` ya band `#` hoti hai. Wo upar-baayein cell (hamesha khali) se muh **right** karke shuru karti hai. Jis cell par khadi ho use saaf karti hai aur saaf cell me dobara nahi jaati. **Batao kitni cells saaf hui, aur wo kis row aur column par rukti hai.**

Har step par:

1. Seedha aage wali cell floor ke andar, khali aur bina saaf ki ho, to wahan jaati hai.
2. Warna **preferred side** ki taraf 90 degree mudkar ek cell chalti hai, agar wahan ja sakti ho.
3. Warna doosri side mudkar ek cell chalti hai, agar wahan ja sakti ho.
4. Dono side band hon to ruk jaati hai.

Shuru me preferred side **right** hai. Har turn ke baad wo **abhi mudi side ka ulta** ho jaati hai. Seedhe chalne se nahi badalti. Machine kabhi ulta nahi mudti.

Function `scrub(floor)` likho jo ye teen numbers lautaye. Rows aur columns 1 se gine jaate hain.
