A suspicious bag stands at junction `1` of a belt network and must reach the inspection room at junction `n`. There are `m` one-way belts; belt `i` goes from `u` to `v` and takes `w` seconds.

At a **working** junction the operator chooses which outgoing belt the bag takes. At a **faulty** junction the diverter normally sends the bag down **any outgoing belt it likes**. The operator has `k` overrides. Each time the bag stands at a faulty junction, he may spend one override, **before the diverter moves**, and then he chooses the belt himself. An override is used up for that one visit only.

A bag at a junction with no outgoing belt, other than `n`, is stuck for ever. The job is done the moment the bag reaches `n`.

**Find the smallest time `T` such that the operator can make sure the bag reaches `n` within `T` seconds, whatever the faulty diverters do.** If he cannot make sure of reaching `n` at all, the answer is `-1`.

Write the function `guaranteedTime(n, k, faulty, belts)` (in Python and C: `guaranteed_time`).
