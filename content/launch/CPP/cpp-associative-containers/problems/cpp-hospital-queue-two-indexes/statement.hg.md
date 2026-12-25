Hospital ka casualty ward intezaar kar rahe patients ko zaroorat se bulata hai, pehle aane se nahi. Jiski **severity zyada** hai wo pehle bulaya jaata hai. Barabar severity mein jo **pehle aaya** wo pehle.

**Class `Ward` likho** in functions ke saath:

- `bool arrive(int id, int severity)`: patient intezaar shuru karta hai. Agar ye `id` pehle se intezaar mein hai to kuch mat badlo aur `false` return karo.
- `int call()`: jiski baari hai us patient ko hatao aur `id` return karo, ya koi na ho to `-1`.
- `bool change(int id, int severity)`: intezaar wale patient ko nayi severity do. Patient ka **purana arrival time wahi rehta hai**. `id` intezaar mein na ho to `false`.
- `bool leave(int id)`: patient ghar chala jaata hai. `id` intezaar mein na ho to `false`.
- `int last()`: us patient ki `id` do jo sabse aakhir mein bulaya jaayega, bina kisi ko hataye, ya koi na ho to `-1`.

Jo `id` bulayi gayi ya chali gayi wo phir aa sakti hai, aur tab uska arrival time naya hota hai. Class ke aas paas ka program likha hua hai.
