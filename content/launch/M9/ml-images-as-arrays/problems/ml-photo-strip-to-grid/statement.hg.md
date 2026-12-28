Photo chhote rangeen dots ki table hai. In dots ko **pixels** kehte hain. Isme `H` rows (height) aur `W` columns (width) hote hain. Har pixel mein 0 se 255 tak ke `C` whole numbers hote hain, jinhe **channels** kehte hain:

- `C = 1`: grey photo. 0 kaala hai aur 255 safed.
- `C = 3`: colour photo. Numbers batate hain ki pixel mein kitni red, green aur blue roshni hai.
- `C = 4`: colour aur ek number aur, jo batata hai ki pixel kitna thos hai.

NumPy mein aisi photo `(H, W, C)` shape ka array hai: pehle row, phir column, phir channel. Yaani `grid[2, 5]` row 2, column 5 ka pixel hai, aur `grid[2, 5, 0]` uska red. Saari ginti 0 se shuru hoti hai.

Gaon ke ek photo studio ka purana camera photo ko numbers ki ek lambi patti (strip) bana kar bhejta hai. Pehle row 0 baayein se daayein, phir row 1, aur aise hi aage. Har pixel ke saare channels ek saath aate hain, phir agla pixel. Isliye colour strip R, G, B, R, G, B, ... chalti hai.

**`strip_to_grid(strip, H, W)` likho.** `strip` 1-D `uint8` array hai (0 se 255 tak ke whole numbers). Uski length $H \cdot W \cdot C$ hai, par `C` koi nahi batata: use khud nikalo. Do cheezein return karo:

1. `grid`, yaani photo `(H, W, C)` shape ke array mein;
2. `means`, length `C` ka 1-D float array: har channel ka saare pixels par mean.

$$\text{means}_k = \frac{1}{H \cdot W} \sum_{r} \sum_{c} \text{grid}_{r,c,k}$$

Yahan $r$ row hai, $c$ column aur $k$ channel.

Function ke aas paas ka program cases padhta hai. Wo tumhare `grid` ki shape, tumhare `means` aur tumhare `grid` ka ek pixel print karta hai.
