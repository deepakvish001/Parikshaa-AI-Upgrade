S1 aur S2 me aapke Java starters me ek band `In` dabba tha: aap sirf `in.nextInt()`, `in.next()` aur `in.nextLine()` bulate the. Ab hum use kholte hain. Neeche wale program ki class wahi kaam karti hai, poori likhi hui:

| Hissa | Kya karta hai |
|---|---|
| `br` | 64 KB buffer (`1 << 16`) wala `BufferedReader`. |
| `st` | Current line ke tokens; 1st line se pehle `null`. |
| `next()` | Jab tak current line me token nahi bacha, agli line padho aur kaato. 1 token lautao, ya input khatam hone par `null`. |
| `nextInt()`, `nextLong()` | Number banaya hua `next()`. |
| `nextLine()` | Tokens bache hon to current line ka baaki hissa, warna agli poori line. |
| `throws IOException` | Padhna fail ho sakta hai, aur Java har padhne wale method se ye bolwata hai. |

`next()` ka `while` hi chaabi hai: khaali lines aur kai lines me phaile numbers ke liye koi khaas code nahi chahiye.

**Tokens ke baad lines.** Line `3` se `3` padhne ke baad reader us line ke `'\n'` ke theek pehle khada hai. Seedha "line padho" ab us line ka khaali baaki hissa lautata hai. C++ me `cin >> n` ke baad `getline` yahi karta hai, aur `nextInt()` ke baad `Scanner.nextLine()` bhi. Hamara `nextLine()` dekhta hai ki koi token nahi bacha aur agli asli line padhta hai. C++ me neeche wala program `getline(cin >> ws, name)` likhta hai: `ws` pehle bacha hua `'\n'` chhodta hai.

> **Note:** `cin >> ws` khaali lines bhi chhod deta hai. Jab khaali line maayne rakhe, to `cin.ignore(numeric_limits<streamsize>::max(), '\n')` use karo, jo theek current line ka baaki hissa chhodta hai.
