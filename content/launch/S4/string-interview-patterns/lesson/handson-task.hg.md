Jaipur ki ek rangoli artist rangeen beads ki ek line bichhati hai, har rang ke liye 1 lowercase letter. Line ke har centre ke liye wo jaanna chahti hai ki uske aas-paas mirror pattern kitna chauda badh sakta hai. **2n - 1 centres me se har ek ke liye us centre ke aas-paas ke sabse lambe palindrome ki length print karo.**

Input 1 line hai jisme a se z tak ke lowercase letters ki string `s` hai, 1 ≤ n ≤ 5000 ke saath, jahan n `s` ki length hai. Centres ko c = 0, 1, …, 2n - 2 number do. Even c index c / 2 wala bead hai; odd c c / 2 aur c / 2 + 1 wale beads ke beech ka gap hai. 2n - 1 numbers wali 1 line print karo, single spaces se alag. Jis gap ke 2 beads alag hain, uski length 0 hai.

`abaab` ke liye `1 0 3 0 1 4 1 0 1` print karo: centre 2 "aba" tak badhta hai aur centre 5 "baab" tak. `aaaa` ke liye `1 2 3 4 3 2 1` print karo. 1 bead ke liye `1` print karo.

Lesson wala loop use karo: `lo = c / 2`, `hi = lo + c % 2`, phir `lo--` aur `hi++` khiskao jab tak dono andar hon aur `s[lo] == s[hi]`. Jab ye rukta hai, palindrome `s[lo + 1 .. hi - 1]` tha, to uski length `hi - lo - 1` hai. 1 rang ke n = 5000 beads ke liye loop lagbhag 12.5 million steps leta hai, jo tez hai. Line ek `string` me banao aur ek baar print karo. Starter input padhta hai; 0 print karne wali line badlo.
