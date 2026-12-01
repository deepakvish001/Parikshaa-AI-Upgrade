| Kahani me clue | Auzaar |
|---|---|
| do nateeje | `if-else` |
| ek value sirf kabhi-kabhi badli | default + `if` |
| band ya slab ("50 se 74") | else-if seedhi, kram me |
| kuch bilkul values (din 1..7, menu number) | `switch` |
| "dono", "aur bhi" / "ya to", "koi bhi" | `&&` / `\|\|` |
| hisaab se pehle kuch safe hona chahiye | `&&` ke saath guard pehle |

**Decision table.** Kai cases wale sawaal ke liye upar triangle jaisi table banao: har case ki ek row, use tay karne wali condition, ek udaharan aur expected output. Phir:

1. Jaancho ki rows **har input ko dhakti hain**: kya koi input kisi row se match nahi karta?
2. Jaancho ki **ek doosre par chadhti nahi**, ya chadhti hain to kaunsi row pehle aani chahiye. "Sab barabar" bhi "do barabar" hai, isliye pehle jaanchna padega.
3. Rows ko **usi kram me** seedhi me badlo, aur udaharanon ko tests ki tarah use karo.
