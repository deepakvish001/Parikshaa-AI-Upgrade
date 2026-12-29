Ek router banao jo har request ko sabse acche matching route ko bheje jisme jagah ho. Route me ek **pattern** jaise `/mess/*/menu`, service ka naam aur ek `limit`.

Word sirf khud se match hota hai, `*` theek ek word se, aur `**` (sirf aakhir me) **ek ya zyada** words se. Matching patterns me left se pehle alag word par, word `*` se jeetta hai, aur `*` `**` se.

Time `t` ki request us route par allowed hai jisne `t - w` se bade times par `limit` se kam requests li hon. **Wo jagah wale sabse acche matching route ko jaati hai**; full routes chhod dete hain. Sirf wahi route use ginta hai.

Class `Router(w)` likho:

- `ADD pattern service limit`: `ADDED`, ya `REPLACED` agar yahi pattern pehle se hai (nayi service aur limit, ginti zero se).
- `DEL pattern`: `DELETED`, ya `ERR not_found`. Sirf yahi exact pattern hatta hai.
- `CALL t path`: service ka naam; koi pattern match na ho to `ERR no_route`; saare matching full hon to `ERR limit`.
