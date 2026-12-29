Write the copy constructor and the destructor of `ScoreCard`, which owns an array of runs, one entry per over. A copy must be **separate**: changing it never changes the original.

The static member `ScoreCard::sheets` must always be the number of run arrays held: the given constructor adds `1` for its array, your copy constructor must add `1` for its own, and your destructor must free the array and take `1` away.

Commands, on cards numbered from `1`:
- `try i p x`: pass card `i` **by value**, add `x` to over `p` of the copy. Print the copy's total, card `i`'s total and `sheets` inside the function.
- `dup i`: keep a copy of card `i` as a new card. Print its number and `sheets`.
- `edit i p x`: add `x` to over `p` of card `i` and print its total.
- `bin i`: destroy card `i` and print `sheets`.

A command on a binned card prints `no`.
