Wo kitchen dhundo jiske band hone se sabse zyada nuksaan hota hai.

- `n` junctions **one-way** roads se jude hain, har road kuch minute leti hai. Junction `i` par `customers[i]` customers hain.
- Har customer ko wo kitchen serve karta hai jo road directions me uske junction tak sabse jaldi pahunche. Kitchen ke apne junction par `0` minute. Jin tak aaj koi kitchen nahi pahunchta, wo ignore.

**Theek ek kitchen** band ho to nuksaan:

- **stranded**: pehle pahunch me the, ab nahi;
- **extra**: jo abhi bhi pahunch me hain unke delivery minutes me kul badhotari.

**Zyada stranded bura hai; tie ho to zyada extra bura; dono barabar hon to sabse chhota junction number lo.**

Function `worstClosure(n, customers, kitchens, roads)` likho (Python aur C me: `worst_closure`) jo kitchen ka junction, stranded ginti aur extra minutes lautaye.
