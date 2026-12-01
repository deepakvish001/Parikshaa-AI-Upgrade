Ek mobile company ne Pune–Nashik highway ke saath ek line me `n` relay masts lagaaye hain. Survey team unki oonchaai kram se likhti hai: `h[1], ..., h[n]`.

Engineers lagaatar masts ke **stretches** `l..r` (jahan `l ≤ r`) dekhte hain. Stretch **bookended** hai jab uska pehla mast aur aakhri mast dono stretch ke sabse oonche masts hon: `h[l] = h[r] = max(h[l..r])`. Beech ke masts dono siron jitne oonche ho sakte hain, par zyada nahi. Aise stretch ko ek sire se doosre tak joda ja sakta hai bina beech ke kisi mast ke signal rokne ke.

**Bookended stretches ki ginti print karo.**

Akela mast ek bookended stretch hai: uska pehla aur aakhri mast ek hi mast hai. Function `bookendStretches(h)` (Python aur C me: `bookend_stretches`) likho. `10^5` masts par har stretch jaanchna bahut dheema hai; stack use karo. Ginti `5000050000` tak ja sakti hai, isliye 64-bit integers lo.
