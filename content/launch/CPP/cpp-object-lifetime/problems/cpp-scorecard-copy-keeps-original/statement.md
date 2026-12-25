A scorer keeps each scorecard as an object that owns an array of runs, one entry for each over. The class `ScoreCard` is given, but two parts are missing. A copy made of a card must be **separate**: changing the copy never changes the original.

**Write the copy constructor and the destructor of `ScoreCard`.** The static member `ScoreCard::sheets` must always be the number of run arrays held: the given constructor adds `1` for its array, your copy constructor must add `1` for its own, and your destructor must free the array and take `1` away.

The program runs these commands on cards numbered from `1`:

- `try i p x`: pass card `i` **by value**, add `x` to over `p` of the copy. Print the copy's total, card `i`'s total and `sheets` inside the function.
- `dup i`: keep a copy of card `i` as a new card. Print its number and `sheets`.
- `edit i p x`: add `x` to over `p` of card `i` and print its total.
- `bin i`: destroy card `i` and print `sheets`.

A command on a binned card prints `no`.
