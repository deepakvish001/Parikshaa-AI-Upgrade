4 hal kiye udaharan un sections me hain jinhe wo sikhaate hain. Yahan wo saath-saath hain, taaki tum 1 chun kar dobara chala sako.

| udaharan | section | kya karta hai | kya dikhata hai |
|---|---|---|---|
| 1: two's complement | binary aur two's complement | 7 values ke liye x, ~x, ~x + 1 aur −x ke 8-bit patterns print karta hai | −x = ~x + 1, sign bit, 8 bits me −(−128) = −128, −1 sab 1s hai |
| 2: gym hafta | set, clear, toggle, check | 7 din ka timetable 1 `int` me rakhta hai aur use 8 baar badalta hai | `\|=`, `&= ~`, `^=`, `(x >> i) & 1`, check ke liye dheema bool array |
| 3: XOR | XOR ke jaadu | facts, XOR swap, khilona cipher aur checksum | `a ^ a` = 0, `a ^ b ^ b` = a, order maayne nahi rakhta |
| 4: bits ginna | `x & (x - 1)` aur `x & -x` | 2^63 − 1 tak ki 9 values ke liye popcount 3 tareekon se, sabse neeche aur sabse upar ka set bit aur power-of-two test | builtins aur Java methods, `1LL` aur `1L`, 0 ka ctz kabhi nahi |

Section 7 ka shift program hal kiya udaharan nahi hai, par use bhi isi tarah use karo.

**Inhe kaise use karein.** Run dabane se pehle output ka andaaza lagao. Udaharan 1 me 8 bits me x = 100 ke liye −x kya hai? `01100100` flip karke `10011011` pao, 1 jodo, aur tumhe `10011100` milta hai. Udaharan 2 me "flip Sun" ke baad kaun se din on hain? Mon, Wed, Fri aur Sun, jo 1 + 4 + 16 + 64 = 85 hai. Udaharan 4 me 2^40 + 6 me kitne bits hain? 3: bit 40, bit 2 aur bit 1.

**Inhe badlo.** Udaharan 2 me aakhir me ek step "flip Sat" jodo aur number ka andaaza lagao: 65 + 32 = 97. Udaharan 4 me list me `1LL << 62` aur `(1LL << 62) - 1` jodo (Java me `1L`) aur unke popcounts ka andaaza lagao, 1 aur 62. Udaharan 3 me key 0 karo: locked codes bas message hain, kyunki `a ^ 0` = a. Ise 32 karo aur letters dekho: 32 bit 5 hai, wo bit jo ASCII me chhote aur capital letters ko alag karta hai, to `'M' ^ 32` hai `'m'`.

Udaharan 1, 2 aur 4 ek aisi line par khatam hote hain jo tez tareeke ko dheeme, seedhe tareeke se compare karti hai. Agar tum program badlo aur wo line `no` kahe, to tumhare badlaav ne koi bit trick tod di. Aage padhne se pehle pata karo kaunsi.
