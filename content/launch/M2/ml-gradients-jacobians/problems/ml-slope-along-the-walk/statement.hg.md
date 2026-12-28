Pahaad par chalne wali ek ladki ko apni jagah ka **gradient** pata hai: har axis ke slope ki ek row, `[east slope, north slope]`. Machine learning ke loss ke paas bhi yahi hota hai, bas axes zyada hote hain. Wo apni marzi ki disha mein nikalti hai, aur us raaste ka slope jaanna chahti hai.

**Walk $w$ ka slope** batata hai ki $w$ ki disha mein **ek unit doori** par height kitni badhti hai, bilkul shuruaat par naapa hua. Walk `[3, 4]` aur walk `[30, 40]` ek hi taraf hain, isliye unka slope barabar hai. Tulna ke liye use **steepest slope** bhi chahiye: is point par kisi bhi disha ki walk ka sabse bada slope.

**`walk_slopes(grads, walks)` likho.** Dono shape `(n, d)` ke float arrays hain: `grads` ki row `i` point `i` ka gradient hai, `walks` ki row `i` wahan se shuru hone wali walk hai. Length `n` ke do 1-D arrays return karo: har walk ka slope, aur har point ka steepest slope.

Agar walk ka har number 0 hai, to wo kahin nahi jaati: uska slope `0` hai. Agar gradient poora 0 hai, to dono jawab `0` hain. Walk ka slope negative bhi ho sakta hai (utaar). Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
