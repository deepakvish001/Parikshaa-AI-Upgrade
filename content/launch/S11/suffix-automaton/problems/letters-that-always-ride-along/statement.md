A song is a string `s`. A query picks the phrase `x` from position `l` to position `r`, and looks at **every** place where `x` appears (places may overlap). **For each of the `q` queries, find `L` and `R`.**

- `L` is the largest number such that in every place there are at least `L` letters before `x`, and these `L` letters are the same everywhere.
- `R` is the same thing for the letters after `x`.

Write the function `forcedAround(s, queries)` (in Python and C: `forced_around`) that gives the pair `L R` for every query.
