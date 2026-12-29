Village ke grain stores tay visiting order me bharo aur subtree totals batao.

`n` villages ka tree hai, village `1` upar; har doosre village `v` se raasta `parent[v]` tak. Store `v` me zyada se zyada `cap[v]` sacks. Shuru me sab khaali.

**`v` se round** pehle `v` jaata hai, phir uske har neeche wale padosi ke paas, **chhota number pehle**, ek ke neeche sab khatam karke agle par.

`q` events hain:

- `1 v L`: `L` sacks ke saath `v` se round. Har store me jitne aa sakein utne. Sacks khatam hone ya sab visit hone par round khatam. Bache sacks wapas.
- `2 v`: **`v` aur uske neeche ke saare villages me abhi kul sacks batao.**
- `3 v`: sirf `v` ka store khaali hota hai.

Function `storeTotals(n, parent, cap, events)` likho (Python aur C me: `store_totals`) jo har type 2 event ka ek total lautaye.
