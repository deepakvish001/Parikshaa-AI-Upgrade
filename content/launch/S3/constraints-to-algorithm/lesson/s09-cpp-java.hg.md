Algorithm dono bhashaon me same hai. Speed aur limits same nahi.

| | C++ | Java |
|---|---|---|
| Simple loops | -O2 ke saath lagbhag 10^8 saade operations per second | JIT warm-up ke baad C++ ke paas, objects ke saath dheema |
| Hamare judge par time limit | 1× | lagbhag 2× |
| Codeforces aur ICPC par time limit | 1× | aksar wahi 1× |
| Tez input | `ios::sync_with_stdio(false); cin.tie(nullptr);` | `BufferedReader` ke saath `StringTokenizer` |
| Tez output | `'\n'`, `endl` nahi | 1 `StringBuilder` ya `PrintWriter`, aakhir me print |
| Numbers ki list | `vector<int>`: saadi values | `ArrayList<Integer>`: har number ke liye 1 object; `int[]` behtar |
| 64-bit integer | `long long` | `long` |

**C++:** C++ -O2 ke saath ~10^8 saade ops/sec. Isiliye constraint table isi par bani hai. Dhyan output ka rakho: `endl` har baar flush karta hai, aur `endl` ke saath 10^6 lines algorithm se zyada time le sakti hain.

**Java:** JIT warm-up aur boxing ka kharch. `ArrayList<Integer>` ya `HashMap<Integer, Integer>` ka har `Integer` alag object hai. Use padhne ka matlab pointer ke peeche jaana, aur banane ka matlab garbage collector ke liye kaam. 10^6 boxed numbers par loop `int[]` ke loop se kai guna dheema ho sakta hai. Hamare judge par Java ko ~2× TL milta hai, par Codeforces/ICPC par aksar same TL. Isliye Integer lists se bacho aur tez I/O rakho, 2× par bharosa nahi.

> **Note:** Sahi Java solution ko TLE milne ki sabse aam wajah `Scanner` hai. 10^4 numbers ke saath theek hai; 10^6 ke saath aksar nahi. Pehli problem se hi `BufferedReader` lo.
