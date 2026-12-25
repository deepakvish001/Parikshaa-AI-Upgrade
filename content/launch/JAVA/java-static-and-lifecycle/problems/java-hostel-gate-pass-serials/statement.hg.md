Hostel `1` se `30` din tak ke gate pass deta hai. Har pass ko serial number milta hai: pehle ko `101`, agle ko `102`, aur aise hi. **Mana ki hui request koi number kharch nahi karti.** Student wapas aakar pass lauta deta hai.

**Class `GatePass` likho** jiska constructor private ho, aur:

- `static GatePass issue(String name, int days)`: naya pass deta hai, ya `null` agar `days` `1..30` mein nahi hai;
- `int serial()`, `String name()`, `int days()`: pass banne ke baad ye kabhi nahi badalte;
- `boolean handBack()`: is pass ko lauta hua mark karta hai aur `true` deta hai. Agar pehle hi laut chuka tha to kuch nahi badalta aur `false` deta hai;
- `static int out()`: jo passes issue hue aur abhi laute nahi, unki ginti.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai:

- `issue NAME D` naye pass ka serial number print karta hai, ya `refused`;
- `back S` serial `S` wale pass ke liye `ok` ya `already` print karta hai, ya `unknown` agar aisa pass issue hi nahi hua;
- `show S` pass ke apne methods se `SERIAL NAME DAYS` print karta hai, ya `unknown`;
- `out` `GatePass.out()` print karta hai.
