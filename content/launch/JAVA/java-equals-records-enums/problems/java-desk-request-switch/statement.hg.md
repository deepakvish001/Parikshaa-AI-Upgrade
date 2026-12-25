Library ka desk chaar tarah ki request leta hai, jo enum `Request` mein di hain. Ek member zyada se zyada `limit` kitaabein rakh sakta hai.

| Request | kab allowed | baad mein kitaabein | charge |
|---|---|---|---|
| `ISSUE` | `limit` se kam hon | ek zyada | 0 |
| `RETURN` | kam se kam ek ho | ek kam | 0 |
| `RENEW` | kam se kam ek ho | utni hi | 5 |
| `LOST` | kam se kam ek ho | ek kam | 200 |

**Class `Desk` mein method `static int[] apply(Request request, int held, int limit)` likho.** Allowed request ke liye wo `{held, charge}` (baad ki kitaabein) lautata hai aur mana hone par `null`.

Aas paas ka program enum declare karta hai, aur `m` members mein se har ek ki kitaabein rakhta hai, shuru mein sab `0`. Har request ke liye wo do numbers print karta hai, ya mana hone par `NO`. Mana hui request kuch nahi badalti. Ant mein wo total charge print karta hai.
