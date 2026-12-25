Ek railway ka main station number `1` hai. Track sirf usse door hi jaata hai: har station se zyada se zyada do lines aage jaati hain, ek **left** aur ek **right**, dono agle station tak. Isliye stations ek binary tree banate hain. Ek **hop** matlab ek station aur agle station ke beech ka track.

Kisi raat station `x` tak aane wala track band hota hai. Tab station `x` aur uske aage ke saare stations kat jaate hain. Controller jaanna chahta hai ki trains ab bhi kitni door ja sakti hain.

**Har raat ke liye, station `1` se kisi na kate station tak ke hops ki sabse badi ginti batao.** Har raat alag hai: agli raat saari lines phir khuli hoti hain.

Function `closedHeights(n, left, right, queries)` likho (Python aur C me: `closed_heights`) jo har query ke liye ek number lautaye.
