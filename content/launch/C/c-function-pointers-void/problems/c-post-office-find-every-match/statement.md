A post office has a rack of token numbers (`int`) and a rack of parcels, each `struct Parcel { char town[12]; int weight; }`. The clerk asks three questions: which tokens are equal to a number, which parcels weigh at least a limit, and which parcels go to a town.

**Write one search that serves all three.**

`const void *findFrom(const void *base, size_t n, size_t size, size_t from, const void *key, int (*fits)(const void *item, const void *key))`

It returns a pointer to the first item, at position `from` or later (counting from 0), for which `fits(item, key)` is not zero. It returns `NULL` if there is none, also when `from` is `n` or more. The three `fits` functions and `main` are written for you: `main` calls `findFrom` again after each hit until it gets `NULL`.
