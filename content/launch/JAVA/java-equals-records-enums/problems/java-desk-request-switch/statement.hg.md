Class `Desk` mein `static int[] apply(Request request, int held, int limit)` likho. Allowed request par `{held, charge}` (request ke baad ki books) aur refused par `null` lautaao. `Request` ek enum hai, aur member zyada se zyada `limit` books rakh sakta hai.

| Request | kab allowed | baad mein books | charge |
|---|---|---|---|
| `ISSUE` | `limit` se kam hain | ek zyada | 0 |
| `RETURN` | kam se kam ek hai | ek kam | 0 |
| `RENEW` | kam se kam ek hai | utni hi | 5 |
| `LOST` | kam se kam ek hai | ek kam | 200 |

Program enum declare karta hai aur `m` members ki books rakhta hai, sab `0` se shuru. Wo do numbers print karta hai, ya refuse par `NO` (kuch nahi badalta), aur ant mein total charge.
