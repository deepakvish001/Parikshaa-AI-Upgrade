Ulta shape: tum chunte ho cheezein kahan jaayengi, aur problem kehta hai **sabse chhote gap, hisse ya doori ko jitna ho sake utna bada karo**. Aam shabd: "sabse bada possible minimum", "jitna door ho sake", "sabse kamzor ka sabse fair hissa".

Ise last true ki tarah likho: **"kya har gap kam se kam d ho sakta hai?"** Chhota d ise sirf aasaan banata hai, to row T...T F...F hai, aur hume **last true** chahiye: true mid par `ans = mid; lo = mid + 1`.

**Tea stalls.** Ek highway km 0 se km 100 tak jaata hai, dono ends par toll plazas hain jo rehne chahiye. Tea stalls km `21 8 40 63 55 85` par hain. Highway office zyada se zyada k = 2 stalls band kar sakta hai, aur chahta hai ki road par sabse paas ke 2 padosi (plazas samet) jitna ho sake door hon.

- **Decision:** kya hum zyada se zyada 2 stalls aise band kar sakte hain ki har gap kam se kam d ho?
- **Check:** stalls sort karo aur km 0 se chalo. Stall rakho agar wo aakhri rakhi cheez se kam se kam d door hai; warna use band karo aur 1 gino. Aakhir me, agar km 100 wala plaza aakhri rakhe stall se d se kam door hai, to wo stall bhi band karo aur 1 aur gino.
- **Greedy sahi kyun hai:** pehla kaafi door wala stall rakhna kabhi bura nahi. Koi bhi plan jo use band karke baad wala rakhta hai, un 2 ko swap kar sakta hai: hamara rakha stall pehle hai, to uske baad wala gap sirf lamba hota hai. Ye phir se exchange argument hai.
- **Range:** `lo = 1`, kyunki stalls alag-alag poore km par hain, to d = 1 ko koi closing nahi chahiye; `hi = 100`, poori road, kyunki koi gap isse lamba nahi ho sakta.

| d | 13 | 14 | 15 | 16 | 17 |
|---|---|---|---|---|---|
| chahiye closings | 2 | 2 | 2 | 3 | 3 |

To jawab 15 hai: 8 aur 63 wale stalls band karo, aur road 0 21 40 55 85 100 padhti hai. Hal kiya udaharan 4 apne input se 3 highways padhta hai, har jawab print karta hai, aur use ek brute force se check karta hai jo band karne ke liye zyada se zyada k stalls ka har set try karta hai.

Yahi shape c gaayon ko stalls me jitna door ho sake rakhna, ek mithai bar ko hisson me kaatna jahan tumhara hissa sabse kam meetha ho, ya bricks ke budget se sabse neechi deewar uthana bhi cover karta hai. Check hai "**pehli kaafi acchi jagah lo, phir aage badho**", ya "**sab kuch d tak uthane me kitna kharch hai?**".

> **Note:** 2 patterns ke moves mix mat karo. "Minimise the maximum" me true mid tumhe **baayen** bhejta hai (`hi = mid - 1`). "Maximise the minimum" me true mid tumhe **daayen** bhejta hai (`lo = mid + 1`). Pehle kaagaz par F aur T ki row likho, aur move usi se nikalta hai.
