**`q` sawaalon me har ek ke liye batao ki parchi `a` se parchi `b` tak ke raaste me kitne dhaage hain.**

`n` alag token numbers ki parchiyan ek board par diye gaye order me ek-ek karke lagti hain. Pehli parchi sabse upar lagti hai. Har agli parchi ke liye upar wali parchi se shuru karo:

- agar naya number parchi ke number se **chhota** hai, to uske **left** me latki parchi par jao; warna **right** wali par;
- ye tab tak karo jab tak us taraf koi parchi na ho. Wahan nayi parchi lagao aur use upar wali parchi se ek dhaage se baandho.

Sawaalon se pehle saari parchiyan lag chuki hoti hain. Raasta upar aur neeche dono ja sakta hai, aur koi dhaaga do baar nahi aata.

`threadSteps(n, order, a, b)` likho (Python aur C me: `thread_steps`) jo `q` jawab order me lautaye.
