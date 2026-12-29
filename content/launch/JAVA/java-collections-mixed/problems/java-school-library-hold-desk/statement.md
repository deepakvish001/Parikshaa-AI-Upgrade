Write the class `Desk` that lends copies of books. A pupil who wants a title with no free copy waits in that title's line. A pupil has **3 places**: every borrowed copy and every wait uses one.

- `String copy(String title)`: a new copy arrives. If somebody waits, the first in line gets it: return that name. Else it stays free: return `shelf`.
- `String borrow(String member, String title)`: `no` if the member already holds or waits for the title, or has no free place. Else `got` (lend a free copy) or `wait` (join the end of the line).
- `String giveBack(String member, String title)`: `no` if the member does not hold the title. Else the copy goes on exactly as in `copy`.
- `boolean cancel(String member, String title)`: take the member out of the line; `false` if not waiting.
- `List<String> books(String member)`: titles held, alphabetical. The list must not change later.
- `int waiting(String title)`: length of the line.
- `String first(String title)`: first name in line, or `-`.
