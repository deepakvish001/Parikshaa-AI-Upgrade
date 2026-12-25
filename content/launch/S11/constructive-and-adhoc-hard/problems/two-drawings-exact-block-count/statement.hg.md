Ek architect `n × m` square tiles ke base par model banati hai. Har tile par wo kuch unit blocks ka stack rakhti hai, ya kuch nahi. Model kho gaya hai, par uske paas uski do drawings hain:

- side drawing har row `i` ke liye us row ke **sabse unche** stack ki height `r_i` deti hai;
- front drawing har column `j` ke liye us column ke sabse unche stack ki height `c_j` deti hai.

Use ye bhi pata hai ki usne **theek** `V` blocks lagaye the.

**Aise model ke har stack ki height batao jo dono drawings se mile aur theek `V` blocks le, ya batao ki aisa koi model nahi hai.** Koi bhi sahi model chalega.

Function `buildModel(r, c, V)` likho (Python aur C me: `build_model`) jo `n × m` heights lautaye, ya model na ho to khaali result (C me: `NULL`).
