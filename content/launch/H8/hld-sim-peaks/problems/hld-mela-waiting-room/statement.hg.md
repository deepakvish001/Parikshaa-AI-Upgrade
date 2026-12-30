**Mela ke stalls ki booking 10:00 par khulti hai, aur roz se das guna bheed ek saath aati hai. Chuno ki har minute kitne log waiting room se andar jaayein, aur kitne servers kiraye par lene hain.** `plan(need)` likho. Wo `{"admit": a, "servers": s}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Naya server shuru hone se pehle hi bheed khatam ho jaati hai, isliye servers poore samay utne hi rehte hain.

`need` ek dict hai. `arrivals` batata hai ki 10:00 ke baad minute 0, 1, 2 aur aage kitne log aate hain. Har minute me ye steps isi kram me hote hain:

1. Is minute ke log line ke ant me lagte hain.
2. Line ke pehle `admit` log andar jaate hain, ya saare, agar utne nahi hain. Jo minute `x` me aaya aur minute `y` me andar gaya, usne `y - x` minute intezaar kiya.
3. **Andar** wo sab hain jo is minute me ya isse pehle ke `stay - 1` minutes me andar gaye. **Waiting** wo hain jo ab bhi line me hain.
4. Is minute ka load `inside * inside_calls + waiting * wait_calls` requests hai: waiting room ka page bhi baar baar haal poochta hai. Yahan `inside` andar ke log hain aur `waiting` line ke.

`arrivals` ke aakhri number ke baad koi nahi aata. Simulation us pehle minute ke saath rukta hai jisme dono baatein sach hon: `arrivals` me aage koi number na bacha ho, aur step 2 ke baad line khaali ho. Wo minute bhi gina jaata hai. Bahut chhota `admit` ho to simulation 30000 minute se bhi lamba chal sakta hai.

Design tab tikta hai jab ye chaaron sach hon:

- `wait`: koi `wait_limit` minute se zyada intezaar na kare;
- `inside`: kisi minute me `inside_max` se zyada log andar na hon, kyunki andar ka har insaan payment hone tak ek stall rok kar rakhta hai;
- `servers`: har minute me load zyada se zyada `servers * server_rpm` ka 80% ho, jahan `server_rpm` wo requests hain jo ek server ek minute me le sakta hai;
- `cost`: `servers * price` zyada se zyada `budget` ho.

Ranges: `admit` 1 se 2000, `servers` 1 se 500, poore number. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.wait_limit`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ admit, servers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
