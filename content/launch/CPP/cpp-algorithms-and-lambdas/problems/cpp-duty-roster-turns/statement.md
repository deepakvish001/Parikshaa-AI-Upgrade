**Write two functions** that rotate a duty list by `k` steps; the doctor at position `0` is on duty. One **forward step** sends the first doctor to the end. One **backward step** brings the last doctor to the front. Each function returns the new position of the doctor who was first **before** the turn.

- `int turnForward(vector<int>& duty, long long k)`
- `int turnBack(vector<int>& duty, long long k)`

The list is never empty, and `k` can be far larger than the list. A returned position is always smaller than the size of the list.
