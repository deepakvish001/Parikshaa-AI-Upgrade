Find the largest total number of health points a vet can save.

- She starts at minute `0`, and every treatment must end by minute `T`.
- There are `n` injured animals. She treats them one after another and may leave any untreated.
- Treating animal `i` takes `t_i` minutes. If its treatment **ends** at minute `F`, she saves `v_i - d_i · F` points from it (it gets worse by `d_i` points every minute).
- An untreated animal adds `0`.
- She has **one** quick shot, usable on at most one animal: that animal's treatment then takes `0` minutes.

Write the function `mostSaved(T, t, v, d)` (in Python and C: `most_saved`). **Return the largest total.**
