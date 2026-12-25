Ek substation me `n` feeders ek line me hain. Switch ON ho to feeder `i` `load[i]` kW leta hai, aur OFF ho to kuch nahi. Operator log book ki `q` entries ek ek karke karta hai:

- `1 l r`: wo `l` se `r` tak har switch ek baar dabata hai. ON wala OFF ho jaata hai, aur OFF wala ON.
- `2 l r`: wo poochta hai ki feeders `l` se `r` abhi kul kitna load le rahe hain.

**Type 2 ke har sawaal ka jawab do.**

Function `feederLoad(n, load, on, ops)` likho (Python aur C me: `feeder_load`) jo jawab kram se lautaye.
