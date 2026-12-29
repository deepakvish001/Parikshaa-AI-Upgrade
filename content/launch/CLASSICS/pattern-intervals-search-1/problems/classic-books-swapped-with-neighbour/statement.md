Find where each code now stands on a shelf that is almost sorted. `n` books were in increasing order of their **code numbers**, all different. Then some books were exchanged with a neighbour. No book took part in more than one exchange, so every book is now **at most one place away** from its correct place.

You get `q` questions, each with one code. **For each code, find the place where that book stands now**, counting from 1, or say `-1` if no book has that code.

Write the function `findBook(shelf, code)` (in Python and C: `find_book`) that answers one question. It is called once per question, so looking at the books one by one is too slow.
