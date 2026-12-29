**Write the classes `MapRepository`, `LogRepository` and `RepositoryContract`**: two stores for the balances of mess members that behave alike, and one test that any such store must pass.

The interface `MemberRepository` is given:

- `save(name, balance)` keeps the balance; a known name gets the new balance.
- `find(name)` returns the balance, or `-1` when the name is not there.
- `remove(name)` returns true, or false when the name is not there.
- `names()` returns the names that are there, in alphabetical order.

`MapRepository()` keeps everything in memory.

`LogRepository(log)` writes to a `Log` that the program hands in. A log only grows: `append(line)` adds a line, `lines()` returns all lines. Every `save` appends `+ name balance`, every `remove` that returns true appends `- name`; nothing else is appended. **A log may already have lines when the repository is made**: they count, in their order.

`RepositoryContract()` has one method, `firstBroken(repository)`. It gets an empty repository, calls it with names of your choice, and returns the first rule that is broken, in this order, or `ok`:

1. `unknown`: for a name never saved, `find` returns `-1` and `remove` returns false.
2. `replace`: after two saves of one name, `find` returns the second balance.
3. `remove`: removing a saved name returns true, and then the name is gone from `find` and `names`.
4. `order`: `names()` is alphabetical, whatever the order of saving, each name once.

The program also hands your contract stores with one fault each. It makes them by extending your `MapRepository`.

In Python the method is `first_broken`.
