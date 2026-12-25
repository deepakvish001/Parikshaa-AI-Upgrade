A vet reaches a flooded farm at minute `0`. There are `n` injured animals, and the rescue boat leaves at minute `T`. She treats animals one after another, and may leave any animal untreated.

Treating animal `i` takes `t_i` minutes. If its treatment **ends** at minute `F`, she saves `v_i - d_i · F` health points from it: the animal gets worse by `d_i` points every minute. An untreated animal adds `0`. Every treatment must end by minute `T`.

The vet also has **one** quick shot. She may use it on at most one animal: that animal's treatment then takes `0` minutes.

**Find the largest total number of health points she can save.**

Write the function `mostSaved(T, t, v, d)` (in Python and C: `most_saved`).
