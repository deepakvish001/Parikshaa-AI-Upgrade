Find the longest common subsequence of two strings in which no two neighbouring letters are the same.

Two lists of films are the strings `a` and `b`. Each film is one letter, its genre: `A` to `E`.

The festival list is made by **crossing films out** of the first list, without changing the order. It must also be possible to get it from the second list in the same way. **Two films next to each other in the festival list must not have the same genre.**

**Return the largest number of films the festival list can have.** It is `0` if the lists share no genre.

Write the function `longestShared(a, b)` (in Python and C: `longest_shared`) that returns it.
