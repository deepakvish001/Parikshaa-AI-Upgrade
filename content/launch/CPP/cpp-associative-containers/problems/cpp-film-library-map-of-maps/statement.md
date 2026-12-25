A town library lends film discs. Every disc has a genre and a title. The same title may sit under two genres; those are two different films.

**Write the class `FilmShelf`** with these four functions:

- `void add(const string& genre, const string& title, int copies)` puts that many copies on the shelf.
- `bool lend(const string& genre, const string& title)` gives away one copy and returns `true`. If there is no copy, it changes nothing and returns `false`.
- `pair<int, string> look(const string& genre)` returns how many different titles of this genre have a copy on the shelf, and the title that comes first in dictionary order. With no title it returns `{0, "-"}`.
- `int genres()` returns how many genres have at least one copy on the shelf.

A title with `0` copies is not on the shelf. Asking about a genre or a title must not put anything on the shelf. The program around the class is written for you.
