Aapka program screen ya file ko khud nahi chhoota. Wo operating system se **system call** se maangta hai, jaise `read` ya `write`, aur 1 system call 2 numbers jodne se kahin mehenga hai. Isliye tez readers aur writers ek **buffer** rakhte hain, kuch KB memory. Output wahan jama hota hai aur 1 bade `write` me nikalta hai; input bade blocks me aata hai. Buffer ko bahar bhejna **flush** hai.

Har dheema default is trick ko todta hai:

| Default | Kya kharcha hai |
|---|---|
| C++ `cin`/`cout` C stdio ke saath synced | Har `>>` aur `<<` C ke stdio se bhi guzarta hai, taaki `printf` aur `cout` 1 stream baant sakein. Har item par extra kaam. |
| C++ `cin` ka `cout` se tie | Har read se pehle `cout` flush hota hai. Har read par 1 `write`. |
| C++ `endl` | `'\n'` aur flush. Har line par 1 `write`. |
| Java `Scanner` | Har token regular expression se dhoondhta hai: sahi, par dheema. |
| Java `System.out.println` | Har call par flush karta hai aur lock leta hai. Har line par 1 `write`. |
| Python `input()` | Har line par extra kaam; `sys.stdin.readline` tez hai. |

Humne apni machine (Linux, GCC 13, OpenJDK 21) par `write` calls gine. Har program ne 1 se 100000 tak, har line par 1 number, ek file me chhape:

| Program | `write` calls |
|---|---|
| C++ `cout << i << endl` | 100000 |
| C++ `cout << i << '\n'`, default sync | 144 |
| C++ `cout << i << '\n'`, 2 tez lines ke baad | 72 |
| Java `System.out.println(i)` | 100000 |
| Java `PrintWriter`, `BufferedOutputStream` ke upar | 72 |

Sabne wahi 588895 bytes likhe. Ek C++ program jo 100000 numbers padh kar har ek chhapta tha, `cin` ke `cout` se tied rehte 100000 `write` calls kar raha tha, aur `cin.tie(nullptr)` ke baad 79.

> **Note:** Default sync kam `write` calls jodta hai par phir bhi aapke program ke andar time leta hai. Hum seconds nahi, ginti dete hain, kyunki seconds machine par nirbhar hain.
