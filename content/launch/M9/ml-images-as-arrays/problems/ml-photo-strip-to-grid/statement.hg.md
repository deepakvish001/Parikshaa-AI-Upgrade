Pixel numbers ki flat strip ko wapas image banao aur har channel ka mean nikaalo.

Photo array `(H, W, C)` hai: row, column, channel. Pixel ke `C` numbers 0 se 255 tak whole numbers hain, inhe channels kehte hain:

- `C = 1`: grey (0 kaala, 255 safed);
- `C = 3`: colour (red, green, blue);
- `C = 4`: colour aur ek aur number, pixel kitna thos hai.

 `grid[2, 5]` row 2, column 5 ka pixel hai, aur `grid[2, 5, 0]` uska red. Ginti 0 se.

Strip pehle row 0 left se right bhejti hai, phir row 1, aur aage. Pixel ke saare channels saath aate hain, to colour strip R, G, B, R, G, B, ... chalti hai.

**`strip_to_grid(strip, H, W)` likho.** `strip` length $H \cdot W \cdot C$ ka 1-D `uint8` array hai; `C` tumhe khud nikaalna hai. Return karo:

1. `grid`, photo, `(H, W, C)`;
2. `means`, length `C` ka 1-D float array: saare pixels par har channel ka mean,

$$\text{means}_k = \frac{1}{H \cdot W} \sum_{r} \sum_{c} \text{grid}_{r,c,k}$$
