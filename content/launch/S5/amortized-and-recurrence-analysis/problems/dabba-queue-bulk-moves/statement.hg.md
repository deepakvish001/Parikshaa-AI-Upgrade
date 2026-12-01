Dadar station par Ganpat kaka ka dabba kona ab poori line ka central sorting point ban gaya hai. Niyam ab bhi **pehle aao, pehle pao** hai, aur wo ab bhi intezaar karte dabbe do gehre crates me rakhte hain jo sirf upar se khulte hain:

- naye dabbe hamesha **crate A ke upar** jaate hain;
- dabba **crate B ke upar** se diya jaata hai;
- jab dabba chahiye aur **crate B khaali** hai, to wo pehle crate A ka **har** dabba, upar se, crate B par le jaate hain. Le jaaya gaya har dabba **1 move** hai. Phir sabse purana dabba B ke upar hai. Jab tak crate B me dabbe hain, crate A ko chhua nahi jaata.

Dabbon ke number aane ke kram me `1, 2, 3, ...` hain. Trains unhe bahut badi khep me laati hain, to commands ye hain:

- `+ k`: `k` naye dabbe aate hain, ek ke baad ek;
- `- k`: `k` sabse purane dabbe diye jaate hain, ek ke baad ek. Hamesha kam se kam `k` dabbe intezaar me hote hain;
- `?`: ek delivery boy sabse purane intezaar karte dabbe ka number poochhta hai. Use padhne ke liye wo crate B ke upar hona chahiye, to agar B khaali hai, pehle crate A le jaaya jaata hai (wo moves ginte hain). Agar koi dabba intezaar me nahi, to jawab `EMPTY` hai aur kuch move nahi hota.

**Har `?` ke liye sabse purane intezaar karte dabbe ka number print karo, ya `EMPTY`. Aakhri command ke baad do numbers print karo: kul moves, aur kisi ek command ke dauraan hue sabse zyada moves.**

Functions `addDabbas(k)`, `removeDabbas(k)` aur `peekOldest()` likho (Python aur C me: `add_dabbas`, `remove_dabbas`, `peek_oldest`). Jab koi dabba intezaar me na ho to `peekOldest()` `-1` lautata hai.

`k` `10^9` ho sakta hai, to dabbon ko ek-ek karke move karna bahut slow hai. Tumhe sirf ye jaanna hai ki har crate me **kitne** dabbe hain. Totals `2^31` paar kar sakte hain: 64-bit integers lo.
