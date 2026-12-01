We follow 1 `set` of prices through 10 operations, with the sorted contents after each change and the answer after each query.

4 inserts bring 40, 25, 60 and a 2nd 25, which the set ignores. At x = 30, ceil finds 40 and floor finds 25, the 2 neighbours of 30. After 40 is erased, the ceil of 30 becomes 60. At x = 70, floor gives 60, and ceil finds nothing and prints NONE.

Watch 2 things: the contents stay sorted whatever the insert order, and a query never changes the set.
