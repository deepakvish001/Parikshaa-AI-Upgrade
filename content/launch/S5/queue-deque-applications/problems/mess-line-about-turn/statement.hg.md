Pune ke ek hostel ka mess ek lambe galiyare se khaana deta hai jiske **har** sire par ek khidki hai. Students galiyare me ek line me khade hote hain, aur ek samay me sirf ek khidki khuli hoti hai: line ka **front** wo sira hai jo khuli khidki ke paas hai. Kabhi-kabhi cook chillata hai "about turn!", khuli khidki band karta hai aur doosre sire wali kholta hai. Koi nahi hilta, par ab line ka purana peechha uska front hai.

`q` commands hain, har line par ek. `x` ek roll number hai.

- `F x`: student `x` front par (khuli khidki wale sire par) judta hai.
- `B x`: student `x` peeche judta hai.
- `f`: front wala student serve hokar jaata hai. Uska roll number print karo, ya `EMPTY`.
- `b`: peeche wala student haar maan kar jaata hai. Uska roll number print karo, ya `EMPTY`.
- `R`: about turn. Front aur peechha aapas me badal jaate hain.
- `Q i`: front se `i`-th student ka roll number print karo, ya `NONE` agar line me `i` se kam students hain.

**Commands ko kram se chalao aur har `f`, `b` aur `Q` ka jawab print karo.**

Line lambi ho sakti hai aur cook aksar chillata hai, isliye **har command `O(1)` time le**: tum line ko sach me ulat nahi sakte. Line ko ek ring buffer me rakho, ek flag ke saath jo batata hai ki line ghoomi hui hai ya nahi, aur chhe functions likho: `joinFront(x)`, `joinBack(x)`, `leaveFront()`, `leaveBack()`, `aboutTurn()` aur `personAt(i)`. Leave functions aur `personAt` jawab na ho to `-1` lautate hain. Python aur C me naam `join_front`, `join_back`, `leave_front`, `leave_back`, `about_turn` aur `person_at` hain.
