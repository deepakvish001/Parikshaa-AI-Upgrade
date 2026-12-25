Ek tile maker ke paas `m` tiles ka box pattern hai. Har tile ka ek glaze number hai. Ek tile layer ke paas `n` tiles ki ek lambi row hai.

Bhatti zyada garam ya thandi chal sakti hai. Tab ek batch ka **har** glaze number ek hi poore number `d` se khisak jaata hai: wo positive, negative ya zero ho sakta hai.

Row ka `m` padosi tiles wala hissa **match** karta hai agar kisi `d` ke liye uski tiles ko dobara jamaakar pattern ban jaaye jisme har glaze number me `d` juda ho. Tiles ka order matter nahi karta, par har glaze ki tiles ki ginti karti hai.

**Row ke matching hisse gino.** Alag shuruaati jagah alag gini jaati hai, aur har hissa apna `d` le sakta hai.

Function `countShifted(pattern, row)` likho (Python aur C me: `count_shifted`).
