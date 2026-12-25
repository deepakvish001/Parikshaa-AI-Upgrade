Mess manager ek bade board par token ki parchiyan lagata hai, har student ki ek parchi, students ke aane ke order me. Saare `n` token numbers alag hain.

Pehli parchi sabse upar lagti hai. Har agli parchi ke liye manager upar wali parchi se shuru karke neeche chalta hai:

- agar naya number parchi ke number se **chhota** hai, to wo uske **left** me latki parchi par jaata hai; warna **right** wali par;
- wo ye tab tak karta hai jab tak us taraf koi parchi na ho. Wahan wo nayi parchi lagata hai aur use upar wali parchi se ek dhaage se baandh deta hai.

Pehle saari parchiyan lagti hain. Phir `q` sawaal aate hain, har ek me board par maujood do token numbers `a` aur `b`. **Har sawaal ke liye batao ki parchi `a` se parchi `b` tak ke raaste me kitne dhaage hain.** Raasta upar aur neeche dono ja sakta hai, aur koi dhaaga do baar nahi aata.

Function `threadSteps(n, order, a, b)` likho (Python aur C me: `thread_steps`) jo `q` jawab order me lautaye.
