`n` explorers ki team ek gehre kuen ko dekhti hai, aur `n` even hai. Har din har explorer ek baar neeche jaata hai: explorer `i` ko depth `depth[i]` tak pahunchna hai, har din wahi depth. Wo hamesha pairs me jaate hain, aur har explorer theek ek pair me hota hai. Pair ke dono ek nayi rope share karte hain, jo dono depths me se gehri wali tak pahunchni chahiye. To explorers `i` aur `j` ki rope ka kharcha `max(depth[i], depth[j])` hai.

Kabhi kabhi do explorers jhagad lete hain. Jab tak jhagda chalta hai, ye dono rope share karne se mana karte hain. Shuru me koi jhagda nahi hai. Phir `q` changes hote hain, har subah ek. Change do explorers `x` aur `y` ka naam leta hai. Agar us waqt unka jhagda chal raha hai, to wo sulah kar lete hain. Agar nahi, to unka jhagda shuru hota hai. **Har waqt har explorer zyada se zyada ek jhagde me hota hai.**

Har change ke baad us din ke pairs naye sire se chune jaate hain. **Har change ke liye uske baad ropes ka sabse kam total kharcha nikaalo.** Agar koi allowed pairing nahi hai, to us din ka jawab `-1` hai.

Function `ropeBills(n, depth, changes)` likho (Python aur C me: `rope_bills`) jo `q` jawab kram se de.
