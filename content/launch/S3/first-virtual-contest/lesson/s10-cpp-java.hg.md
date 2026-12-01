Dono languages me template:

| Hissa | C++ | Java |
|---|---|---|
| Fast input | `ios::sync_with_stdio(false); cin.tie(nullptr);` | ek `FastReader`: `BufferedReader` aur `StringTokenizer` |
| Fast output | `'\n'`, kabhi `endl` nahi | `BufferedWriter` ke upar ek `PrintWriter` |
| 64-bit | `using ll = long long;` | `long` |
| Har test | `void solve()`, t baar bulaaya | `static void solve()`, t baar bulaaya |
| Aakhir me | kuch extra nahi | `main` ke aakhir me `out.close()` |

**C++:** sirf zaroori rakho: fast I/O, `long long`, aur har test ke liye `solve()`. Jo macros roz use nahi karte, wo bugs chhupaate hain.

**Java:** template hai `class Main`, ek `FastReader`, ek `PrintWriter` aur `solve()`, aakhir me `out.close()`. Close bhoole to kuch nahi likha jaata: khaali output ke saath test 1 par WA. 2·10^5 numbers ke liye `Scanner` bahut dheema hai.

**Dono:** `solve()` ke andar ke locals har test me taaze shuru hote hain. Global ya `static` counter ko haath se reset karna padta hai; hands-on ka bug yahi hai.
