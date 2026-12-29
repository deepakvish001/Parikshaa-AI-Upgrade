**`load_report(km, on, off)` likho.** Teeno arguments length `n` ke 1D integer NumPy arrays hain: station `i` ka kilometre mark `km[i]` (strictly increasing), chadhne wale `on[i]` aur utarne wale `off[i]`. Train khaali shuru hoti hai, aur jo train me nahi wo nahi utarta. Teen cheezein return karo:

1. `load`: length `n` ka array, har station se train nikalte waqt andar kitne log.
2. `gap`: length `n - 1` ka array, har station aur agle station ke beech kilometre.
3. `work`: ek integer, total **passenger-kilometres**: har aadmi ko train me tay kiye har kilometre ke liye ek baar gino.
