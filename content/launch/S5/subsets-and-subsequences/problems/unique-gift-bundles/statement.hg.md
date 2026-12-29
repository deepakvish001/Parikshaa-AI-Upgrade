Shelf par `n` items hain, item `i` `a_i` ka; daam **repeat** ho sakte hain. Bundle me har item **zyada se zyada ek baar** aur total **theek** `k`. Do bundles **same** hain agar unki price list same ho: `2 1 2` me 2 aur 1 chunne ke dono tareeke bundle `1 2` hain.

**Total `k` wala har alag bundle print karo, phir alag bundles ki ginti.**

- Ek line me ek bundle, daam **badhte** order me.
- Lines **dictionary order** me, daam ko numbers ki tarah milao: `1 1 3`, `1 2 2` se pehle; `2 3`, `5` se pehle.
- Koi na ho to sirf `0` print karo.

**Sorted** daamon par recursive function `buildBundles(a, start, left, cur, out)` likho (Python aur C me: `build_bundles`):

- `left = 0` ho to `cur` save karo;
- warna `i` ko `start` se `n − 1` tak chalao aur `a[i]` try karo. `i > start` aur `a[i] = a[i − 1]` ho to `a[i]` skip karo. `a[i] > left` par ruk jao.

Zyada se zyada 5000 bundles hain.
