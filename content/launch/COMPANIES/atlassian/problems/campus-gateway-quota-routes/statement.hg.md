Ek college app me ek gateway hai jo har request ko kisi service ke paas bhejta hai. Route me ek **pattern** hota hai jaise `/mess/*/menu`, service ka naam aur ek `limit`.

Pattern me word sirf usi word se match hota hai, `*` theek ek word se, aur `**` (sirf aakhir me) **ek ya zyada** words se.

Jab kai patterns ek path se match karein, to unhe left se word-word milao: pehli jagah jahan wo alag hain, wahan word `*` se jeetta hai, aur `*` `**` se.

Ek route pichhle `w` seconds me zyada se zyada `limit` requests leta hai: time `t` ki request tab allowed hai jab route ne `t - w` se bade times par `limit` se kam requests li hon. **Request sabse acche matching route ko jaati hai jisme abhi jagah ho**; full route ko chhod dete hain, search wahin khatam nahi hoti. Sirf request lene wala route use ginta hai.

Class `Router(w)` likho, in commands ke saath:

- `ADD pattern service limit`: jawab `ADDED`, ya `REPLACED` agar yahi pattern pehle se hai (nayi service aur limit, aur ginti dobara zero se).
- `DEL pattern`: jawab `DELETED`, ya `ERR not_found`. Sirf yahi exact pattern hatta hai.
- `CALL t path`: jawab service ka naam; koi pattern match na ho to `ERR no_route`; match hon par sab full hon to `ERR limit`.
