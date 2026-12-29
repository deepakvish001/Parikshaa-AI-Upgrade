**City `1` se city `n` tak pahunchne ke liye kam se kam kitne paise chahiye?** Pahunch na sake to jawab `-1` hai.

- Tank me `cap` litre aata hai aur **shuru me khali hai**.
- `m` two-way roads hain. Road par `len` litre lagta hai, aur kam se kam `len` litre ho tabhi le sakte ho.
- Har city me apne price per litre wala pump hai. Pump **sirf ek kaam karta hai: tank poora bharta hai**. `f` litre bacha ho to `price × (cap − f)` dete ho aur `cap` litre lekar nikalte ho.
- Kuch na khareedna bhi chalega, aur city me jitni baar chahe aa sakte ho.
- Aakhir me bacha fuel bekaar hai.

`fullTankTrip(n, cap, price, roads)` likho (Python aur C me: `full_tank_trip`). `price[i]` city `i` ka price hai, aur har road `(u, v, len)` hai.
