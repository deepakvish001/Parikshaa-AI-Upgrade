We run a hand-written `next_permutation` on [1 2 3] until it returns `false`. Each frame is 1 call: the pivot i, the j it swaps with, and the reversed suffix.

Watch 3 things. The pivot is the last place where a value is smaller than its right neighbour. After the swap the suffix is still falling, so reversing it makes it as small as it can be. After 3 2 1 there is no pivot: the call reverses everything, gives 1 2 3 back and returns `false`.
