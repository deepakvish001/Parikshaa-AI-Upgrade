Seth Girdharilal Chandni Chowk me anaaj ki wholesale dukaan chalate hain, aur unke munim har naye clerk ko purane bahi-khata ke zamaane ke ek khel se parakhte hain. Wo do bahut lambe totals kagaz ki parchiyon par likhte hain, **har parchi par ek digit**, aur har total ki parchiyon ko ek chain me baandh dete hain. Chain ki pehli parchi par **sabse bada (most significant) digit** hota hai, agli parchi par agla digit, aur aise hi, aakhri parchi par units digit tak.

Har total ki parchiyan `1` se numbered hain. `len` parchiyon wale total ke liye, `h` pehli parchi hai, `d[i]` parchi `i` par likha digit hai, aur `next[i]` parchi `i` ke baad wali parchi hai, ya `0` agar parchi `i` aakhri hai.

Clerk ko **dono totals ka jod** isi tarah likhna hai: parchiyon ki ek nayi chain, sabse bada digit pehle. Totals me `10^5` tak digits ho sakte hain, to koi calculator (aur koi `long long`) unhe nahi rakh sakta.

Jaise, totals `987` aur `45` se `1032` milta hai, aur `999` aur `1` se `1000`.

Tumhe totals ke kai jode milte hain. **Har jode ke liye jod print karo.**

Ek function `addLists(val, nxt, headA, headB, freeSlot)` likho (Python me: `add_lists(val, nxt, head_a, head_b, free)`, C me: `add_lists(val, nxt, head_a, head_b, free_slot)`). Dono totals ek hi arrays me rehte hain: `val[i]` parchi `i` par likha digit hai aur `nxt[i]` agli parchi, "koi nahi" ke liye `0`. `freeSlot` se aage ke slots khaali hain, jod ki har parchi ke liye jagah ke saath; jod ki parchiyan wahin banao. Jod ki pehli parchi lautao. **Jodne ke liye kisi total ko integer ya string me mat badlo**: chains par digit digit jodo. Tum arrays ki jagah pointers ya references ke saath asli nodes bhi bana sakte ho.

> **Note:** Tum units digit se jodte ho, par chains doosre sire se shuru hoti hain. Har jagah ke liye pehli parchi se units digit tak phir se chalna `10^5` digits ke liye bahut zyada dheema hai.
