Ek ghaati me `n` neeche wale station hain aur upar ridge par `n` upar wale station. Dono baayein se daayein `1..n` number kiye gaye hain. Engineers ko **har** neeche wale station se ek rassi baandhni hai, har ek **alag** upar wale station tak.

Neeche wale station `i` se upar wale station `j` tak ki rassi ka kharcha `cost[i][j]` hai. Agar `cost[i][j]` `-1` hai, to wo rassi nahi lag sakti.

Do rassiyan **katti** hain agar ek doosri ke baayein se shuru ho par uske daayein khatam ho. Har katne wale jode ko ek spacer chahiye, aur ek spacer ka daam `p` hai. Yaani jo rassi teen rassiyon ko kaatti hai, use teen spacer chahiye.

**Rassiyon aur spacers ka sabse chhota total kharcha batao, aur ye bhi ki kitne alag plan us kharche tak pahunchte hain.** Do plan alag hain agar koi neeche wala station alag upar wale station se juda ho.

Function `cheapestRopes(n, p, cost)` likho (Python aur C me: `cheapest_ropes`) jo ye do numbers lautaye.
