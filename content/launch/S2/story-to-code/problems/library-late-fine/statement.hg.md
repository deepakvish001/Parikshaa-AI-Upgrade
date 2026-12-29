Tumhe `q` book returns milte hain, har ek me late dino ki ginti aur book ka price. Har ek ka fine nikaalo. Rules ye hain:

- Late days **1 se 7** tak har din ke **2 rupees**.
- Late days **8 se 30** tak har din ke **5 rupees**.
- **Day 30 ke baad** har late day ke **10 rupees**.
- Fine **kabhi bhi book ke price se zyada nahi** hota. Agar din jod kar zyada banta hai, to reader book ka price hi deta hai.

Har din ka charge uske apne slab ke rate se lagta hai. To jo book 10 din late hai wo 7 × 2 + 3 × 5 = 29 rupees deti hai, 10 × 5 = 50 nahi. Jo book time par wapas aaye uske 0 late days hain aur wo 0 deti hai.

Isse do functions se likho:

- `fineOf(d, p)` ek return ka fine lautata hai;
- `lateFines(days, price)` late days ka array aur prices ka array leta hai, aur `fineOf` ko bula kar fines ka naya array lautata hai, har return ke liye ek.

Inke aas-paas ka program input padhta hai aur tumhare function ka lautaya array ek line par single spaces ke saath print karta hai.
