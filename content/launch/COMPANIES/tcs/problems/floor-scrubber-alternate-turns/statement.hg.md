Ek cleaning machine godown ke floor par kaam karti hai. Floor `r` rows aur `c` columns ka grid hai. Cell khali `.` hoti hai ya usme boxes ka dher `#` hota hai. Machine upar-baayein cell se shuru karti hai, jo hamesha khali hai, aur uska muh **right** ki taraf hota hai. Jis cell par wo khadi hoti hai use saaf karti hai, aur saaf cell me dobara kabhi nahi jaati.

Har step par wo ye karti hai:

1. Agar seedha aage wali cell floor ke andar, khali aur bina saaf ki hai, to wahan chali jaati hai.
2. Warna wo apni **preferred side** ki taraf 90 degree mudti hai aur ek cell chalti hai, agar us cell me ja sakti ho.
3. Warna doosri side mudkar ek cell chalti hai, agar us cell me ja sakti ho.
4. Dono side band hon to ruk jaati hai.

Shuru me preferred side **right** hai. Har turn ke baad preferred side **us side ka ulta** ho jaati hai jidhar wo abhi mudi. Seedhe chalne se ye nahi badalti. Machine kabhi ulta nahi mudti.

**Batao kitni cells saaf hui, aur machine kis row aur column par rukti hai.**

Function `scrub(floor)` likho jo ye teen numbers lautaye. Rows aur columns 1 se gine jaate hain.
