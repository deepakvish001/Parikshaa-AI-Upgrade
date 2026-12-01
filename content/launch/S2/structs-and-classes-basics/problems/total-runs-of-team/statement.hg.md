Sunrise Public School me Sports Day hai, aur aakhri event do houses ke beech ek lamba cricket match hai: team `A` aur team `B`. Scorer, Mr. Bhatt, har player ke liye ek line likhte hain: player ka **naam**, **team** ka letter aur us player ke **runs**.

Tumhe `n` players milte hain. Har player ek record hai jisme teen fields hain: naam, team aur runs.

**Team A ke kul runs aur team B ke kul runs print karo. Phir jeetne wali team ke top scorer ka naam print karo.**

- Jis team ke kul runs zyada hain, wo jeetti hai.
- Top scorer jeetne wali team ka wo player hai jiske sabse zyada runs hain. Agar unme se do ya zyada ke sabse zyada runs barabar hon, to jo input me **pehle** aata hai use print karo.
- Agar dono totals **barabar** hon, to koi nahi jeeta: naam ki jagah `TIE` print karo.
- Kisi team me ek bhi player na ho, ye ho sakta hai. Tab uska total `0` hai.

Totals bahut bade ho sakte hain: 2·10^4 tak players, har ek ke 10^9 tak runs. Total ke liye C++ me `long long` aur Java me `long` use karo.

Har player ko ek record ki tarah rakho: C++ me `struct Player`, Java me `static class Player`. Phir do functions likho:

- `teamTotal(players, t)` players ki list aur ek team letter `t` leta hai, aur team `t` ke kul runs lautata hai.
- `winnerLine(players, totalA, totalB)` line 2 ka text lautata hai: top scorer ka naam, ya `TIE`.

Starter code input ko list me pehle se padh leta hai, `A` aur `B` ke liye `teamTotal` bulata hai, aur dono lines print karta hai.
