The school library keeps `n` books on one long shelf, in increasing order of their **code numbers**. All codes are different. During the lunch break some children exchanged books with a neighbour. No book took part in more than one exchange, so every book is now **at most one place away** from its correct place.

The librarian asks `q` questions, each with one code. **For each code, find the place where that book stands now**, counting from 1, or say `-1` if no book has that code.

Write the function `findBook(shelf, code)` (in Python and C: `find_book`) that answers one question. It is called once per question, so looking at the books one by one is too slow.
