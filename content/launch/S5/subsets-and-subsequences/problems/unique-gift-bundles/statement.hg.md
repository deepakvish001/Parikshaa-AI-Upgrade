Simran Amritsar me ek chhoti gift shop chalati hai. Rakhi se pehle wo school fest ke stall ke liye gift bundles banati hai. Uski shelf par `n` items hain, aur item `i` ka daam `a_i` rupaye hai. Daam **repeat** ho sakte hain: same daam waale items ek hi tarah ke item hain, jaise do bilkul ek jaise keychains.

Bundle shelf ke items ka ek set hai, har item **zyada se zyada ek baar**, jiske daamon ka jod **theek** `k` ho. Do bundles **same** hain agar unki daamon ki list same hai, chahe wo alag items use karein. Jaise, daam `2 1 2` ke saath, bundles "pehla 2 aur 1" aur "doosra 2 aur 1" dono bundle `1 2` hi hain.

**Total `k` waala har alag bundle print karo, phir alag bundles ki ginti.**

- Har bundle apni line par print karo, uske daam **badhte** kram me, spaces ke saath.
- Lines **dictionary order** me print karo: do lines ko daam-daam karke, numbers ki tarah, compare karo, aur pehla alag daam faisla karta hai. To `1 1 3`, `1 2 2` se pehle aata hai, aur `2 3`, `5` se pehle.
- Bundles ke baad ek line me unki ginti print karo. Agar koi bundle nahi hai, to sirf `0` print karo.

Ek recursive function `buildBundles(a, start, left, cur, out)` likho (Python aur C me: `build_bundles`) jo **sorted** daamon par kaam karta hai:

- base case `left = 0` hai: `cur` ek bundle hai, use save karo;
- warna `i` ko `start` se `n − 1` tak loop karo aur `a[i]` ko `cur` ka agla item bana kar try karo. `a[i]` ko skip karo jab `i > start` aur `a[i] = a[i − 1]`. Loop rok do jab `a[i] > left`.

Jawab me zyada se zyada 5000 bundles hain.
