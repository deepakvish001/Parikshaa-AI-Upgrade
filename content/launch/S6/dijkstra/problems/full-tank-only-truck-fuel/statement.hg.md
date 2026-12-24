Jaspal city `1` se city `n` tak truck le jaata hai. Uske tank me `cap` litre aata hai, aur wo **khali tank se shuru karta hai**. `m` two-way roads hain, aur ek road par `len` litre lagta hai. Road tabhi le sakta hai jab kam se kam `len` litre ho.

Har city me ek pump hai jiska apna price per litre hai. Ek ajeeb naye rule se pump **sirf ek kaam karta hai: tank poora bharta hai**. Yaani `f` litre bacha ho to wo `price × (cap − f)` deta hai aur `cap` litre lekar nikalta hai. Wo kuch na khareede, ye bhi chalega. Kisi bhi city me wo jitni baar chahe aa sakta hai.

**City `n` tak pahunchne ke liye kam se kam kitne paise chahiye?** Aakhir me bacha fuel bekaar hai. Pahunch na sake to jawab `-1` hai.

Function `fullTankTrip(n, cap, price, roads)` likho (Python aur C me: `full_tank_trip`). `price[i]` city `i` ka price hai, aur har road `(u, v, len)` hai.
