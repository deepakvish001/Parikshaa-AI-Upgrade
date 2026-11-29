**Is hisse ke C++ jaal:**

- Bina value ka local variable **kachra** rakhta hai: hamesha value do.
- Signed overflow undefined hai: hone se pehle `long long` aur `1LL *` use karo.
- `pow` double lautata hai; `(int) pow(10, 2)` 99 ban sakta hai. Guna karo.
- `endl` har baar flush karta hai: `"\n"` use karo.
- `cin >>` ke turant baad `getline` khaali line padhta hai: `getline(cin >> ws, s)` use karo.
- Doubles `7.00` ki jagah `7` chhapte hain jab tak `fixed << setprecision(2)` na lagao.

**Is hisse ke Java jaal:**

- Bade literals ko `L` chahiye: `10000000000L`.
- Cast operand par jaata hai: `(long) a * b`, `(long) (a * b)` nahi.
- `"Total " + a + b` text jodta hai; jod ke aas-paas brackets lagao.
- `Math.round` `long` lautata hai; fixed decimals ke liye `printf("%.2f%n", x)`.
- Bade inputs ke liye kabhi `Scanner` nahi; `In` dabba use karo.
