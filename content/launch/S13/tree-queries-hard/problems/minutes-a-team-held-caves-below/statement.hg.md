Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi, dono ke beech ek tunnel hai. To kisi bhi do caves ke beech theek ek raasta hai. Cave `v` ka **neeche wala hissa** matlab khud `v`, usse khodi gayi saari caves, unse khodi gayi saari caves, aur aise hi aage.

Mine me kai digging teams kaam karti hain. Team ka number `1` se `n` tak hota hai. Ek cave ek waqt par zyada se zyada ek team ki hoti hai, aur minute 0 par koi cave kisi team ki nahi. Phir time ke kram me `q` cheezein hoti hain:

- `1 t u v c`: minute `t` par team `c` `u` se `v` tak ke raaste ki **har** cave le leti hai, dono ends bhi. Jo cave kisi aur team ki thi, wo is minute se us team ki nahi rehti. Jo cave pehle se team `c` ki hai, wo usi ki rehti hai.
- `2 t v c`: pay clerk jaanna chahta hai ki minute `t` tak `v` ke neeche wale hisse me team `c` ke kitne **cave-minutes** hain. Is hisse ki har cave ke liye 0 se `t` tak ke wo minutes gino jinme cave team `c` ki thi, aur in numbers ko jodo.

Jaise, jo team 3 caves ko minute 5 se minute 9 tak rakhti hai, use 12 cave-minutes milte hain. Alag alag waqt bhi judte hain: team ek cave kho kar baad me phir le sakti hai.

**Clerk ke har sawaal ka jawab do.**

Function `caveMinutes(n, p, ops)` likho (Python aur C me: `cave_minutes`) jo jawab kram se lautaye.
