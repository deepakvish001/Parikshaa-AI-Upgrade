Ek gaon ke kisano ki `n` tractor attachments ki list hai. Tractor me `m` hook points hain, `0` se `m - 1` tak. Attachment `i` teen numbers se banta hai:

- `a[i]`: bit `j` tab `1` hai jab wo hook point `j` use karta hai,
- `f[i]`: wo kisan jo uska maalik hai,
- `v[i]`: uska daam.

Attachment `i` ka maalik ek aur attachment **udhaar** lekar dono ek saath lagana chahta hai. Udhaar wala attachment **doosre kisan** ka hona chahiye, aur dono **koi bhi hook point common use na karein**.

**Har attachment `i` ke liye udhaar mil sakne wale attachment ka sabse bada daam batao, ya koi na ho to -1.**

Function `bestPartner(m, a, f, v)` likho (Python aur C me: `best_partner`) jo `n` jawab kram se lautaye.
