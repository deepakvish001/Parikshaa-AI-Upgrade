Gaon ke mele mein Meena ek board game khelti hai jisme khaane `0` se `n - 1` hain. Aakhri khaane par pahunchte hi game khatam. Uske paas do sahi dice hain: chhota 1 se `small` dikhata hai, bada 1 se `big`, har side ka chance barabar. Uski aadatein tay hain: khaane `s` par wo `bold[s]` chance se bada dice leti hai, warna chhota.

Khaane `s` se ek turn, roll `k` aane par:

- Agar `s + k` aakhri khaane se aage hai, to wo `s` par hi rehti hai aur kuch nahi milta.
- Warna wo `s + k` par utarti hai aur turant khaane `to[s + k]` par le jaayi jaati hai, seedhi ya saanp se. Saade khaane par `to` wahi khaana hai. Wo sirf ek baar le jaayi jaati hai, chahe naye khaane par bhi seedhi ya saanp ho.
- Phir use `coins[q]` milte hain, jahan `q` wo khaana hai jahan wo ant mein pahunchi. Ye negative bhi ho sakta hai.

Game mein baad ke coins uske liye kam ke hain: pehle turn ke coins poore gine jaate hain, doosre turn ke `keep` guna, teesre ke `keep` square guna, aur aage aise hi.

$$\text{worth}(s) = \mathbb{E}\left[ c_1 + \text{keep} \cdot c_2 + \text{keep}^2 \cdot c_3 + \dots \right]$$

Yahan $c_1, c_2, \dots$ uske turns ke coins hain jab wo `s` se shuru karti hai, aur $\mathbb{E}$ saare rolls aur choices par average hai. Game hamesha bhi chal sakta hai.

**`square_worth(to, coins, bold, small, big, keep)` likho.** `to` aur `coins` 1-D integer arrays hain, `bold` 1-D float array, sab ki length `n`. `n` worths ka array return karo. Seedhi ya saanp wale khaane se shuru karna allowed hai: pehle roll se pehle wo kahin nahi le jaayi jaati. Aakhri khaane ki worth 0 hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
