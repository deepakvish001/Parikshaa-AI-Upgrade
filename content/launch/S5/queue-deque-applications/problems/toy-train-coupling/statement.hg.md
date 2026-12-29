Toy train me coaches **engine wale sire** (aage) ya **peechhe** judte hain, aur sirf kisi sire se hi alag hote hain. Poore input me har coach number zyada se zyada ek baar judta hai. `q` commands process karo:

- `F x`: coach `x` engine ke bagal me jodo; `B x`: peechhe jodo;
- `f`: engine ke bagal wala coach alag karo; `b`: aakhri coach alag karo. Jawab uska number, ya `EMPTY`;
- `P x`: engine se coach `x` ki position (engine ke bagal wala 1), ya abhi juda na ho to `GONE`.

**Har `f`, `b` aur `P` ka jawab print karo.**

Paanch functions likho: `attachFront(x)`, `attachBack(x)`, `detachFront()`, `detachBack()` aur `positionOf(x)`. Khaali train par detach functions `-1` lautaate hain, aur `x` juda na ho to `positionOf(x)` `-1`. Python aur C me naam `attach_front`, `attach_back`, `detach_front`, `detach_back` aur `position_of` hain. Har command `O(1)` ka ho.
