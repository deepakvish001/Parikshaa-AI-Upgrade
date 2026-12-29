Us function mein **bug dhoondho** jo class scores ko chances banata hai aur ek class batata hai.

`n` clips ek batch ki tarah chalte hain, `c` languages ke saath. Scores $z_{i0}, z_{i1}, \ldots$ wale clip $i$ ke liye language $j$ ka chance hai

$$p_{ij} = \frac{\exp(z_{ij})}{\sum_{l} \exp(z_{il})}$$

jahan $l$ `c` languages par chalta hai. **Call** sabse bade chance wali language hai; tie mein sabse chhota number. Ye sabse bada chance `bar` se **kam** ho to call `-1` hai.

Akela bheja clip har language ke liye chance `1.0` paata hai. Batch mein doosra clip aaye to pehle clip ke chances badal jaate hain, jabki uske scores wahi hain. Aur ek clip ke chances ka sum aksar 1 nahi hota.

**Dhoondho kya galat hai aur `name_language(scores, bar)` theek karo.** `scores` ka shape `(n, c)` hai. Chances, shape `(n, c)`, aur calls, `(n,)` shape ka integer array, return karo. Scores 1000 tak bade ho sakte hain, aur chances tab bhi sahi hone chahiye. Inputs ko mat badalna. Function ke aas paas ka reading aur printing sahi hai.
