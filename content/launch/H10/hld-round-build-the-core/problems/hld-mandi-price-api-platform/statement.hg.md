**Ek class `Platform` likho jo mandi ke daam ka API bechti hai: keys, limits, metering aur aisa bill jiska jod sahi nikle.**

Wo ek baar banti hai, `Platform(plans, grace)`. `plans` plan ke naam se `fee`, `free`, `price` aur `rate` wala ek dict deta hai. Paisa poore paise me hai; floats mat lo. `now` seconds me hai aur kabhi peeche nahi jaata. Month `now // 2592000` hai, minute `now // 60` hai.

- `open(account, plan)` har account ke liye ek hi baar aata hai, sabse pehle; account isi plan se shuru karta hai.
- `change(now, account, plan)`: **agle month ki shuruaat** se rate aur bill dono ke liye ye plan chalta hai. Month ka aakhri change ginta hai.

**Keys** ke naam `"k1"`, `"k2"`, `"k3"` aage isi tarah hain, jis kram me bani, saare accounts milakar.

- `make_key(now, account)` ek nayi key lautata hai jo abhi se chalti hai.
- `replace(now, key)` usi account ki ek nayi key lautata hai. Purani `now + grace` se theek pehle tak chalti hai. Agar `key` kabhi bani hi nahi, `now` par nahi chalti ya pehle replace ho chuki hai, to `None` lautao aur kuch mat badlo.

**`call(now, key, request, units)`** inme se jo pehle fit ho wo lautata hai:

1. `"bad key"` agar aisi koi key `now` par nahi chalti.
2. `"ok"` agar is account ki is `request` id wali call pehle kabhi, kisi bhi key se, accept ho chuki hai. Ye repeat kahin nahi ginta, chahe `units` kuch bhi ho.
3. `"slow down"` agar account ki, saari keys milakar, is minute me pehle se `rate` calls accept ho chuki hain. Kuch gina ya yaad nahi rakha jaata.
4. `"ok"`: accept; uske `units` is month me is key par jaate hain.

**`bill(account, month)`** ab tak ki accept hui calls aur changes se, us month ke plan ke saath, `(total, lines)` lautata hai, aage ke month ke liye bhi.

- `used` us month me account ki saari keys ke units hain. **Charge** `(used - free) × price / 1000` hai, upar round kiya hua, ya 0 agar `used` zyada se zyada `free` hai. `total` `fee` plus charge hai.
- `lines` me us month me units wali har key ke liye `(key, amount)` hai, chahe amount 0 ho, keys ke banne ke kram me. Har key ko pehle `charge × its units / used` neeche round karke milta hai. Bache hue paise ek-ek karke un keys ko jaate hain jinka isme sabse bada hissa kata; barabar ho to pehle bani key ko.

**Java, C++ aur JavaScript me.**

- `make_key` ka naam `makeKey` hai. `None` ki jagah `null` (Java, JavaScript) ya `nullopt` (C++) hai.
- Java aur C++: `plans` ek map hai jo naam se `Plan` deta hai, jisme `fee`, `free`, `price` aur `rate` hain. `bill` ek `Bill` lautata hai jisme `total` aur `lines` hain, yaani `Line` ki list, har ek me `key` aur `amount`.
- JavaScript: `plans` ek object hai, `plans[name].fee`. `bill` `[total, lines]` lautata hai, aur har line `[key, amount]` hai. Amount number ya `BigInt` ho sakta hai.
- Amount 64 bits me aa jaata hai, par `units × price` aur `charge × units` ho sakta hai na aayein. Wahan `BigInteger` (Java), `__int128` (C++) ya `BigInt` (JavaScript) lo.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
