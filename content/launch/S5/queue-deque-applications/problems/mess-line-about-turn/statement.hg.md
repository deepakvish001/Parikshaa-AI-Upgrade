Students ek line me khade hain. `q` commands process karo (`x` roll number hai):

- `F x`: `x` aage judta hai; `B x`: `x` peechhe judta hai;
- `f`: aage wala nikalta hai; `b`: peechhe wala nikalta hai. Roll number print karo, ya `EMPTY`;
- `R`: about turn: aage aur peechhe badal jaate hain;
- `Q i`: aage se `i`-th student ka roll number print karo, ya `i` se kam students hon to `NONE`.

**Har `f`, `b` aur `Q` ka jawab print karo.**

**Har command `O(1)` time le**, isliye line ko sach me ulta nahi kar sakte. Use ring buffer me rakho ek flag ke saath jo bataye ki line ghoomi hai, aur chhe functions likho: `joinFront(x)`, `joinBack(x)`, `leaveFront()`, `leaveBack()`, `aboutTurn()` aur `personAt(i)`. Jawab na ho to leave functions aur `personAt` `-1` lautaate hain. Python aur C me naam `join_front`, `join_back`, `leave_front`, `leave_back`, `about_turn` aur `person_at` hain.
