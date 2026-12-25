A music library has one long song written as a string `s`, one letter for each note. A music teacher picks a segment of it, the notes from position `l` to position `r`. Call this phrase `x`. She looks at **every** place where `x` appears in the song (places may overlap).

She notices that some notes always come with `x`. Let `L` be the largest number such that in every place, there are at least `L` notes before `x`, and these `L` notes are the same everywhere. Let `R` be the same thing for the notes after `x`.

**For each of her `q` segments, find `L` and `R`.**

Write the function `forcedAround(s, queries)` (in Python and C: `forced_around`) that gives the pair `L R` for every query.
