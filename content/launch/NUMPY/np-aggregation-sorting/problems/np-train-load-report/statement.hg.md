Ek local train `n` stations par rukti hai. Station `i` ke liye uska kilometre mark `km[i]` (strictly increasing), chadhne wale `on[i]` aur utarne wale `off[i]` pata hain. Train khaali shuru hoti hai. Koi aisa kabhi nahi utarta jo train mein na ho.

**`load_report(km, on, off)` likho.** Teeno arguments length `n` ke 1D integer NumPy arrays hain. Teen cheezein return karo:

1. `load`: length `n` ka array, har station se train nikalte waqt kitne log andar hain.
2. `gap`: length `n - 1` ka array, har station aur agle station ke beech kilometre.
3. `work`: ek integer, total **passenger-kilometres**: har aadmi ko har us kilometre ke liye ek baar gino jo usne train mein tay kiya.
