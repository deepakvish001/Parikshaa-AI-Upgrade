A school library lends copies of books. A pupil who wants a title with no free copy waits in the line of that title. A pupil has **3 places**: every borrowed copy and every wait uses one.

**Write the class `Desk`** with these methods:

- `String copy(String title)` a new copy arrives. If somebody waits for the title, the first in line gets it: return that name. Else the copy stays free: return `shelf`.
- `String borrow(String member, String title)` returns `no` if the member already holds or waits for the title, or has no free place. Else returns `got` and lends a free copy, or returns `wait` and puts the member at the end of the line.
- `String giveBack(String member, String title)` returns `no` if the member does not hold the title. Else the copy goes on exactly as in `copy`.
- `boolean cancel(String member, String title)` takes the member out of the line, or returns `false` if not waiting.
- `List<String> books(String member)` the titles held, in alphabetical order. The list must not change later.
- `int waiting(String title)` the length of the line.
- `String first(String title)` the first name in line, or `-`.
