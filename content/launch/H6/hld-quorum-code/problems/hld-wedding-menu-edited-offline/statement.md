**Write a class `Phone` that keeps the main dish of a wedding menu on one of `p` family phones, and loses no edit when 2 people edit without knowing of each other.**

Phones are numbered from 0. Each may be edited without a network and sends its state to others now and then. Messages can come late, twice or never.

A **version** is a pair `(dish, counts)`. `counts` is a list of `p` whole numbers: place `i` says how many edits of phone `i` this version knows of. A phone can hold several versions at once.

- Version A is **older** than version B if no place of A's `counts` is larger than the same place of B's, and at least one place is smaller.
- If all places are equal, they are the same version.
- Otherwise they were made **apart**: neither knew of the other.

The program makes `Phone(me, p)`, where `me` is its own number. At first it holds nothing. Write:

- `edit(dish)`: a person saw all versions on this phone and chose `dish`. One new version replaces everything held. Each place of its `counts` is the largest number in that place among the versions that were held, or 0 if there were none. Then add 1 to place `me`.
- `receive(versions)`: a list of versions from a message, perhaps an old one of this phone. Put them together with the versions held. Keep every version that is not older than another one, and the same version only once.
- `held()`: return the list of versions held, in any order.

Two versions with the same `dish` but different `counts` are different versions. Keep both if neither is older.

**In Java, C++ and JavaScript.**

- Java: a version is a `Version`: `version.dish()` and `version.counts()`, a `List<Integer>`. Make one with `new Version(dish, counts)`. `receive` gets a `List<Version>`, and `held` returns one.
- C++: a version is a `Version` with `dish` and `counts`, a `vector<int>`. `receive` gets a `vector<Version>`, and `held` returns one.
- JavaScript: a version is an object `{ dish, counts }`, not an array.
