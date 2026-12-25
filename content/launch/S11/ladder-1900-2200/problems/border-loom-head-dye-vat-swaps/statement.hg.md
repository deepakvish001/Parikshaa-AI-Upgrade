Sari border `n` knots ki ek row hai, har knot red `R`, green `G` ya blue `B`. Ek chhota loom head knots ko left se right padhta hai. Uske `s` states hain, `0` se `s-1` tak. Ek table batati hai ki har state aur har colour ke liye ek knot padhne ke baad kaun sa state hota hai.

Studio `q` orders par kaam karta hai:

- `1 l r abc`: knots `l..r` ko badle hue vats se dobara dye karo. Wahan har red knot colour `a` ban jaata hai, har green `b`, har blue `c`. Word `abc` me `R`, `G` aur `B` ek ek baar hain.
- `2 l r x`: head ko state `x` me rakho, use knots `l..r` padhne do, aur **jis state par wo khatam hota hai wo batao**. Border nahi badalta.

**Doosre type ke har order ka jawab do.**

Function `runHead(table, border, orders)` likho (Python aur C me: `run_head`) jo bataye gaye states kram se lautaye.
