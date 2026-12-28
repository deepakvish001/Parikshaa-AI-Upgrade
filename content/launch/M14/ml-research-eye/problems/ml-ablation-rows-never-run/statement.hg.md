Ek model ke `k` parts hain, aur har ek ko on ya off kiya ja sakta hai. Poore ablation ke liye $2^k$ runs chahiye, par ek report unmein se kuch hi dikhati hai. Uski table parts ke baare mein aakhir bata kya sakti hai, aur ek khula sawaal kitne kam runs se suljhega?

### Effects

Run ka asli score **effects** ka sum hai: ek base number, har on part ka ek number, aur parts ki har us jodi ka ek number jo dono on hain.

$$\text{score}(S) = b + \sum_{i \in S} w_i + \sum_{i < j,\ i, j \in S} w_{ij}$$

Yahan $S$ on parts ka set hai. Teen ya zyada parts ka saath mein koi effect nahi hota. Har effect koi bhi real number ho sakta hai. Maan lo table ka har run apna asli score bilkul exact dikhata hai.

### Table kya bata sakti hai

Effects is kram mein likhe jaate hain: base, parts 1 se `k`, phir jodiyan (1,2), (1,3), …, (1,k), (2,3), …, (k−1,k).

- **Blind change** har effect mein ek number jodta hai, saare zero nahi, aur table ke har run ka score waisa hi rehta hai. Jin effects ka number zero nahi, unhe wo **chhoota** hai.
- Effect **free** hai agar koi blind change use nahi chhoota: table uski value tay kar deti hai.
- Blind change **minimal** hai agar koi doosra blind change sirf uske chhuye hue effects mein se kuch ko, aur ginti mein kam ko, na chhoota ho.
- Do effects **mixed** hain agar koi minimal blind change dono ko chhoota hai. Mixed effects ko jodne se **group** banta hai: x agar y ke saath mixed hai, aur y agar z ke saath, to teeno ek group mein hain.

**Do functions likho:**

- `blind(runs, k)` do cheezein return karta hai. Pehli, blind changes ki sabse badi ginti jinmein koi bhi baakiyon ke multiples ka sum na ho. Doosri, har effect ke ek label ki list: free effect ke liye `0`; warna uske group ka number, jahan groups 1, 2, … us kram mein gine jaate hain jismein wo list mein pehli baar aate hain.
- `fewest_extra(runs, k, a, b)` runs ki sabse chhoti ginti return karta hai, kisi bhi on/off setting ke, jo table mein jodne par ek bataya hua effect free ho jaaye. Agar `b` 0 hai to ye part `a` ka effect hai, warna jodi (`a`, `b`) ka. Agar wo pehle se free hai to 0 return karo.

`runs` strings ki list hai, jaise `"0110"`, jahan character number `i` tab `1` hai jab part `i` on ho. Functions ke aas paas ka program cases padhta hai aur results print karta hai.
