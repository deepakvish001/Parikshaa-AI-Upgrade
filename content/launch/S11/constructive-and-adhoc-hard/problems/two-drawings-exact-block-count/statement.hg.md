`n × m` model ke har stack ki height batao jo dono drawings se mile aur theek `V` blocks le, ya batao ki aisa model nahi.

- Har tile par unit blocks ka stack hai, khaali bhi ho sakta hai.
- Side drawing har row `i` ke **sabse unche** stack ki height `r_i` deti hai.
- Front drawing har column `j` ke sabse unche stack ki height `c_j` deti hai.
- **Theek** `V` blocks lage hain.

Koi bhi sahi model chalega.

Function `buildModel(r, c, V)` likho (Python aur C me: `build_model`). **`n × m` heights return karo, ya model na ho to khaali result (C me: `NULL`).**
