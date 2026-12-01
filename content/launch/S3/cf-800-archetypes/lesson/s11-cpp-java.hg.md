| Zaroorat | C++ | Java |
|---|---|---|
| YES ya NO print | `cout << (ok ? "YES" : "NO") << '\n';` | `out.println(ok ? "YES" : "NO");` ek `PrintWriter out` ke saath, ya `StringBuilder` |
| Minimum, maximum | `*min_element(a.begin(), a.end())`, `*max_element(...)` | seedha loop; `Arrays.stream(a).min()` dheema hai aur `OptionalInt` lautata hai |
| Sort | `sort(a.begin(), a.end())` | `Arrays.sort(a)` |
| Chhoti values gino | `int cnt[101] = {0};` | `int[] cnt = new int[101];` (default me zero) |
| "Odd" test | `x % 2 != 0` | `x % 2 != 0` |

Is level ke jaal:

- **Kai test cases matlab bahut output.** C++ me `endl` nahi, `'\n'` use karo; `endl` har baar flush karta hai. Java me lines `StringBuilder` me jodo aur ek baar print karo; `System.out.println` ki 10^5 calls dheemi hain.
- **Sum overflow hota hai.** 10^9 tak ke 2·10^5 numbers ka sum 2·10^14 tak jaata hai, `int` ki limit se bahut upar. `long long` aur `long` use karo.
- **Khaali range.** Khaali vector par `*min_element` undefined behaviour hai; pakka karo ki n ≥ 1.
- **Negative remainder.** `-3 % 2` dono languages me `-1` hai.
