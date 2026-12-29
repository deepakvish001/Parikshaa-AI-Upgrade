Har query ke liye ek station aur uske aage ka sab kaat do, aur batao tree ab kitna gehra hai. Station `1` root hai. Har station se zyada se zyada do lines aage jaati hain, ek **left** aur ek **right**, isliye stations ek binary tree banate hain. Ek **hop** ek station aur agle ke beech ka track hai.

Query station `x` tak aane wala track band karti hai. Tab station `x` aur uske aage ke saare stations kat jaate hain.

**Har query ke liye, station `1` se kisi na kate station tak ke hops ki sabse badi ginti batao.** Har query alag hai: agli me saari lines phir khuli hoti hain.

Function `closedHeights(n, left, right, queries)` likho (Python aur C me: `closed_heights`) jo har query ke liye ek number lautaye.
