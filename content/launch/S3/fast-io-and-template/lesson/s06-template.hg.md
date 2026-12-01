Template wo file hai jo sochne se pehle paste karte ho. Use itna chhota rakho ki 30 seconds me padh lo. Hamare template ke har hisse ka ek kaam hai:

| Hissa | C++ | Java | Kyun |
|---|---|---|---|
| Headers | `bits/stdc++.h`, `using namespace std;` | `java.io.*`, `java.util.*` | Har library, koi list nahi sambhaalni. |
| 64-bit naam | `using ll = long long;` | `long` | 10^9 tak ke 10^5 numbers ka sum 32 bits ko overflow karta hai. |
| Fast I/O | wo 2 lines | `In`, `PrintWriter out` | Pichhle 3 sections. |
| `solve()` | 1 test: padho, hal karo, chhapo | wahi | 1 test aur T tests ek hi code hain. |
| Test loop | `cin >> t; while (t--) solve();` | `while (t-- > 0) solve();` | 1 test ho to `t` ka read hata do. |
| End | `main` lautta hai, `cout` flush hota hai | `out.flush()` | Flush nahi, to Java output nahi. |

Jo isme nahi hai, wo bhi faisla hai: koi `#define` loops nahi, `push_back` ke macros nahi, dabaav me samajhne wale 1-letter naam nahi. Macro 3 letters bachata hai aur bug chhupa sakta hai. Debug lines stderr par jaati hain, jaisa 3rd hal kiya udaharan dikhata hai, to unhe bhi macro nahi chahiye.

> **Note:** Apna template ek baar yaad se type karo, aur sirf wahi badlo jo samajhte ho. Aisi lines se bhara copy kiya template jo aap samjha na sako, contest me khatra hai.
