`n` bachchon ki class ne test diya, aur teacher ko average pata hai. Thode alag bachche hote to average bhi thoda alag hota. Kitna alag? Unke paas doosri class nahi hai, isliye wo isi class se nayi classes nikaalti hain.

Ek **redrawn class** mein bhi `n` bachche hote hain. Har ek ko **poori** purani class mein se chuna jaata hai, isliye ek hi bachcha do ya zyada baar aa sakta hai, aur koi doosra ek baar bhi nahi. Teacher aisi `times` redrawn classes banati hain aur har ek ka average mark nikaalti hain.

Picks ek random generator se aate hain. Wo ek `seed` se shuru hota hai, yaani aisa number jo uske saare random numbers tay kar deta hai: wahi seed hamesha wahi picks deta hai. Bilkul wahi picks paane ke liye jo hum chahte hain, ye do lines ek baar, jaisi hain waisi hi chalao:

- `rng = np.random.default_rng(seed)`
- `picks = rng.integers(0, n, size=(times, n))`

`picks` ki row `b` redrawn class `b` hai: 0 se `n - 1` tak ke `n` index, har ek `marks` ke ek bachche ko batata hai.

**`redrawn_averages(marks, times, seed)` likho.** `marks` `n` poore numbers ka 1-D array hai. Teen numbers return karo: `times` averages mein se **sabse chhota**, **beech wala** aur **sabse bada**.

Beech wale ke liye averages ko badhte kram mein rakho. `times` odd ho to jo beech mein hai wo lo. `times` even ho to beech ke do ka average lo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
