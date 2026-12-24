Two cinema halls plan one film festival together. Each hall has a list of films in the order it wants to show them. Each film is written as one letter, its genre: `A` to `E`. The lists are the strings `a` and `b`.

The festival list is made by **crossing films out** of hall one's list, without changing the order. The same festival list must also be possible to get from hall two's list in the same way. The audience gets bored, so **two films next to each other in the festival list must not have the same genre**.

**Find the largest number of films the festival list can have.** It is `0` if the lists share no genre.

Write the function `longestShared(a, b)` (in Python and C: `longest_shared`) that returns it.
