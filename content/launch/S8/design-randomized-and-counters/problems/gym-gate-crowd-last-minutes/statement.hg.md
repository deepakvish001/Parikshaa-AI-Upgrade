Ek gym ka gate har andar aane wale group ko note karta hai. Trainer ki screen jaanna chahti hai ki pichhle kuch seconds me kitni bheed aayi.

- `enter(t, people)`: `people` logon ka ek group second `t` par andar aata hai. Ye kuch nahi lautata.
- `recent(t)`: batao ki pichhle `window` seconds me kitne log andar aaye, yaani aise second `s` par jahan `t - window < s ≤ t`.

Saare calls ke times `t`, calls ke kram me, kabhi ghatte nahi. Ek hi second par kai calls ho sakte hain. `recent` call sirf un groups ko ginta hai jo calls ki list me usse pehle andar aaye.

**Class `GymGate` likho**, constructor `GymGate(window)` aur ye do methods ke saath, itne tez ki bahut saare calls chal jaayein. C me naam `gate_new`, `gate_enter` aur `gate_recent` hain.
