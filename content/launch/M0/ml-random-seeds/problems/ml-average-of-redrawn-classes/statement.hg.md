Class ko `times` baar resample karo aur averages me se sabse chhota, beech wala aur sabse bada lautao.

**Redrawn class** me bhi `n` bachche hote hain, har ek **poori** purani class se chuna gaya, isliye koi bachcha do ya zyada baar aa sakta hai aur koi bilkul nahi.

Picks `seed` se shuru hue random generator se aate hain: same seed hamesha same picks deta hai. Ye do lines ek baar, jaisi hain waisi, chalao:

- `rng = np.random.default_rng(seed)`
- `picks = rng.integers(0, n, size=(times, n))`

`picks` ki row `b` redrawn class `b` hai: 0 se `n - 1` tak ke `n` indices, har ek `marks` ke ek bachche par.

**`redrawn_averages(marks, times, seed)` likho.** `marks` `n` poore numbers ka 1-D array hai. Har redrawn class ke marks ka average nikaalo.

**Teen numbers return karo: `times` averages me sabse chhota, beech wala aur sabse bada.**

Beech wale ke liye averages ko sort karo. `times` odd ho to bilkul beech wala lo; even ho to beech ke do ka average.

Aas paas ka program cases padhta hai aur results print karta hai.
