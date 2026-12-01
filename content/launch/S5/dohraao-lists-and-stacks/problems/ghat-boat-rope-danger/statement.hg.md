Varanasi ke Assi Ghat par naav waale Ganga ka record rakhte hain. `n` dinon tak har subah Kallu patthar ke gauge par paani ka level padhta hai: `a[1], a[2], …, a[n]`, millimetre me.

Jo naav waala din `d` par apni naav baandhta hai, wo rassi us din ke level ke hisaab se lagata hai, `c` millimetre dheel ke saath. Naav tab tak surakshit hai jab tak paani din `d` ke level se zyada se zyada `c` upar rahe. Wo pehle baad wale din `j > d` par **khatre** me hai jab level `c` se **zyada** upar ho: `a[j] > a[d] + c`. Theek `c` ki badhat abhi bhi surakshit hai.

**Har din `d` ke liye print karo ki din `d` par bandhi naav khatre ke din se pehle kitne din surakshit rehti hai, yaani `j − d`.** Agar record me baad ka koi din khatre ka din nahi hai, to `-1` print karo.

Example ke liye, `c = 2` aur levels `3 1 4 6 2 7` ke saath: din 1 (level 3) par bandhi naav tab khatre me hai jab level 5 se upar ho, jo pehli baar din 4 (level 6) par hota hai, to jawab 3 hai. Din 3 (level 4) par bandhi naav ko 6 se upar level chahiye: din 4 par theek 6 hai, jo abhi bhi surakshit hai, to khatre ka din, din 6 hai aur jawab 3 hai. Din 4 (level 6) kabhi 8 se upar level nahi dekhta: `-1`.

Ek function `daysToDanger(a, c)` likho (Python aur C me: `days_to_danger`) jo `n` jawab lautaye. 120000 tak din ho sakte hain, aur har din se aage chalna `n²/2` steps le sakta hai jab nadi hafton tak utarti rahe: poori call `O(n log n)` ya usse tez time me chalni chahiye.
