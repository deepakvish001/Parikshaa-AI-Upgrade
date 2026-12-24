Ek chhoti airline ke paas `n` airports hain. Uski rotation sheet kehti hai ki airport `i` par utarne wala crew agli flight hamesha airport `nxt[i]` ki leta hai. Ye `i` khud bhi ho sakta hai, jo ek local round flight hai.

Airport **home airport** hai agar wahan se shuru karke sheet ke hisaab se chalne wala crew ek ya zyada flights ke baad wahan dobara utarta hai. **Loop** un airports ka set hai jinhe aisa crew wapas aane se pehle visit karta hai.

**Home airports ki ginti aur alag alag loops ki ginti batao.**

Function `returnLoops(n, nxt)` likho (Python aur C me: `return_loops`) jo ye do numbers lautaye.
