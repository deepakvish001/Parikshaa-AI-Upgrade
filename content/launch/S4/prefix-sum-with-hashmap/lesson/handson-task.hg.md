Howrah station par 2 chai ki stall bagal-bagal hain. n dinon tak maalik likhte hain ki har stall ne kitne cup beche: stall A ke liye `a[i]` aur stall B ke liye `b[i]`. **Dinon ke un stretches ko gino jinme dono stalls ne kul barabar cup beche.**

Pehli line me `n` hai (1 ≤ n ≤ 10^5). Doosri line me `a` ki n values hain, aur teesri me `b` ki n values, har ek 0 se 10^9 tak. 1 number print karo: stretches ki ginti. Ye 2147483647 se badi ho sakti hai.

`a = 5 3 4 6 2 3` aur `b = 4 5 2 6 4 2` ke liye roz ke antar `1 -2 2 0 -2 1` hain. Kul antar 0 wale stretches din 1..6, 2..3, 2..4, 3..5 aur 4..4 hain. 5 print karo. 4 dinon ke liye jahan dono stalls ne roz 7 cup beche, saare 10 stretches ginte hain. 10 print karo.

Har din ko `d = a[i] - b[i]` banao. Barabar total ka matlab hai d ka stretch milkar 0 banta hai, to tum aaj ka prefix hi dhoondhte ho. Prefix ko `long` me rakho: 10^9 cup ke 10^5 din `int` ki range paar kar jaate hain. `HashMap<Long, Integer>` lo, use khaali prefix se shuru karo, aur daalne se pehle dhoondho. Starter input padhta hai aur `count` print karta hai; loop bharo.
