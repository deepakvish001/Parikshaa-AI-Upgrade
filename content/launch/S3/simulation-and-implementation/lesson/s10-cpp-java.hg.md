Logic ek hi hai. Helpers aur bugs alag hain.

| Zaroorat | C++ | Java |
|---|---|---|
| Grid dekhne wala helper | `main` me lambda: `auto inside = [&](int r, int c) { ... };` | ek `static` method; grid aur uske size `static` fields me |
| Grid | `vector<string> g(rows)` | `char[][] g`, rows `br.readLine().toCharArray()` se |
| Dobara lagne wali line | `queue<pair<int,int>>` | `ArrayDeque<int[]>` |
| State → pehla kadam | `map<string, long long>`, ya chhote states ke liye array | `HashMap<String, Long>`, ya `long[]` |
| Aage ke zero | `printf("%02lld:%02lld\n", h, m)` | `String.format("%02d:%02d", h, m)` |
| Range ke bahar index | **undefined behaviour**: kachra, baad me crash, ya pass bhi | turant `ArrayIndexOutOfBoundsException`, line number ke saath |

Aakhri row sabse zaroori hai. C++ me `g[-1][c]` padhne wala walk koi aur memory padh kar chupchaap aage badh sakta hai, aur bug test 17 par ajeeb Wrong Answer ban kar dikhta hai. Pehle hi pakdo: local tests `-fsanitize=address,undefined` aur `-D_GLIBCXX_DEBUG` ke saath compile karo, ya debug karte waqt `.at(i)` use karo, aur chhote random grids ka stress test ek dheeme, simple version ke saamne chalao. Java me stack trace line bata deta hai.
