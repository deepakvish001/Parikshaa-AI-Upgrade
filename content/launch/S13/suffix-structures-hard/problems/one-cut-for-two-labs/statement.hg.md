Ek strand me `n` beads hain, aur lowercase letters ki string `s` unke types batati hai. Do labs strand ko study karna chahti hain, to use **ek baar** kaata jaata hai, do padosi beads ke beech. Left lab ko left piece milta hai aur right lab ko right piece. Dono pieces me kam se kam ek bead hota hai.

Pattern ek non-empty string hai. Strand me uski jagah wo saari positions hain jahan wo aata hai; jagah overlap kar sakti hain. Cut ke baad koi jagah **whole** hai agar uske saare beads ek hi piece me hain. Jis jagah ke beads cut ke dono taraf hain wo toot jaati hai aur kisi ke liye nahi gini jaati.

Pattern **fair** hai agar koi aisa cut hai jiske baad dono labs ke paas is pattern ki whole jagah barabar hain, aur ye ginti kam se kam 1 hai. Alag patterns alag cuts use kar sakte hain.

**Alag-alag fair patterns gino.**

Function `fairPatterns(s)` likho (Python aur C me: `fair_patterns`) jo ye ginti lautaye.
