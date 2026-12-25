Ek research boat ne `n` buoys ko ek lambi line me baandha hai. Buoys ke number `1` se `n` tak hain, lekin line numbers ke kram me **nahi** chalti. Har buoy `i` apne neeche ke paani ki gehrai `depth[i]` dikhata hai, aur uski rassi agle buoy `next[i]` se bandhi hai. `next[i] = 0` ka matlab hai line wahan khatam. Line buoy `head` se shuru hoti hai aur har buoy se theek ek baar guzarti hai.

**Deepening run** line par ek ke baad ek aane wale buoys ka group hai, jisme har gehrai apne theek pehle wali gehrai se strictly zyada hoti hai.

**Sabse lambi deepening run me kitne buoys hain, ye batao.** Akela ek buoy bhi length 1 ki run hai.

Function `deepestRun(head, depth, next)` likho (Python aur C me: `deepest_run`) jo ye number lautaye. Arrays index 1 se shuru hote hain. C++, Java, C aur JavaScript me teesre array ka naam `nxt` hai.
