**`n` stations me se har ek par gate aise chuno ki gates ka daam aur saare pass refunds ka sum sabse kam ho, aur wo print karo.** Station `i` par **card gate** `card[i]` rupaye me ya **QR gate** `qr[i]` rupaye me.

`m` companies hain; company `j` ke paas un stations ki list hai jo uska staff use karta hai. Gates tay hone par wo sabse sasta leti hai:

- **card pass**: card gates par free, QR gate wale har listed station ke `p` rupaye;
- **QR pass**: QR gates par free, card gate wale har listed station ke `q` rupaye;
- **double pass**: har jagah chalta hai, kul `r` rupaye.

`p`, `q`, `r` har company ke alag hain. Companies passes par jo dengi, metro wapas karega.

`cheapestGates(n, card, qr, companies)` likho (Python aur C me: `cheapest_gates`) jo sabse chhota sum lautaye.
