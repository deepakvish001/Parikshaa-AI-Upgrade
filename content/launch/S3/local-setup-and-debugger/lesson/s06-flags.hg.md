Judge C++ ko `g++ -std=c++17 -O2` se compile karta hai aur aapko koi warning nahi dikhata, aur Java ko `-ea` ke bina chalata hai. Apni machine par aap wo checks chalu kar sakte ho jo judge band rakhta hai:

| Flag | Kya pakadta hai | Keemat |
|---|---|---|
| `-Wall -Wextra` | compile ke waqt: set hone se pehle use hua variable, `if (x = 5)`, signed aur unsigned ki tulna, chhoota hua `return` | run time par kuch nahi: hamesha lagao |
| `-fsanitize=address` | array ya `vector` ke bahar padhna ya likhna, `delete` ke baad use | lagbhag 2 guna ya zyada dheema, aur bahut zyada memory |
| `-fsanitize=undefined` | signed overflow, bahut door shift, 0 se bhaag | dheema |
| `-D_GLIBCXX_DEBUG` | range ke bahar `v[i]`, toote iterators, unsorted data par `lower_bound` | kuch calls O(n) extra kaam karti hain: har `lower_bound` poori range jaanchta hai |
| `java -ea` | Java me aapki apni `assert` lines | thoda |

Local jaanch wala build, `-g` jod kar taaki reports me line numbers aayein:

```bash
g++ -std=c++17 -O2 -g -Wall -Wextra -fsanitize=address,undefined -D_GLIBCXX_DEBUG a.cpp -o a
```

Report me 1st line problem ka naam batati hai aur aapki file ke naam wali 1st line, line number deti hai. Undefined-behaviour checker message ke baad bhi chalta rehta hai; `-fno-sanitize-recover=all` 1st par rok deta hai.

Java har index khud jaanchta hai aur usme undefined behaviour nahi hai, to use sanitizer nahi chahiye. Uska chupchap bug overflow hai; aisi jagah `assert cond : "message";` se guard karo, jo sirf `java -ea Main` me chalta hai. C++ me ulta hai: `<cassert>` ka `assert(cond)` default me chalu hai, aur `-DNDEBUG` use band karta hai.

> **Note:** Sanitizer build dheema aur bhookha hai, to use sirf chhote aur medium tests par bug dhoondhne ke liye lo. Speed plain `-O2` build se naapo, kyunki judge wahi chalata hai. Submit kiye code me kabhi `#define _GLIBCXX_DEBUG` mat daalo: tab judge bhi dheemi checked library chalayega.
