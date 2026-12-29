**Ek class `Platform` likho jo mandi ke daam ka API bechti hai: keys, limits, metering aur aisa bill jiski lines jodne par poora total mile.**

Wo ek baar banti hai, `Platform(plans, grace)`. `plans` plan ke naam se `fee`, `free`, `price` aur `rate` wala ek dict deta hai. Paisa poore paise me hai; floats mat lo. `now` seconds me hai aur kabhi peeche nahi jaata. Month `now // 2592000` hai, minute `now // 60` hai.

- Har account ke liye `open(account, plan)` ek hi baar call hota hai, uski baaki saari calls se pehle; account isi plan se shuru karta hai.
- `change(now, account, plan)`: **agle month ki shuruaat** se rate aur bill dono ke liye ye plan chalta hai. Ek month me kai changes hon to aakhri wala ginta hai.

**Keys** ke naam `"k1"`, `"k2"`, `"k3"` aage isi tarah hain, jis kram me bani, saare accounts milakar.

- `make_key(now, account)` ek nayi key lautata hai jo abhi se chalti hai.
- `replace(now, key)` usi account ki ek nayi key lautata hai. Purani tab tak chalti hai jab tak samay `now + grace` se kam hai. Agar `key` kabhi bani hi nahi, `now` par nahi chalti ya pehle replace ho chuki hai, to `None` lautao aur kuch mat badlo.

**`call(now, key, request, units)`** inme se jo pehle fit ho wo lautata hai:

1. `"bad key"` agar aisi key hai hi nahi ya wo `now` par nahi chalti.
2. `"ok"` agar is account ki is `request` id wali call pehle kabhi bhi, uski kisi bhi key se, accept ho chuki hai. Ye repeat kahin nahi ginta, chahe `units` kuch bhi ho.
3. `"slow down"` agar account ki, saari keys milakar, is minute me pehle se `rate` calls accept ho chuki hain. Kuch gina ya yaad nahi rakha jaata.
4. `"ok"`: call accept hai, aur uske `units` is month me is key par jaate hain.

**`bill(account, month)`** ab tak ki accept hui calls aur changes se, us month ke plan ke saath, `(total, lines)` lautata hai. Month aage ka bhi ho sakta hai.

- `used` us month me account ki saari keys ke units hain. **Charge** `(used - free) × price / 1000` hai, upar round kiya hua, ya 0 agar `used` zyada se zyada `free` hai. `total` `fee` plus charge hai.
- `lines` me us month me units wali har key ke liye `(key, amount)` hai, chahe amount 0 ho, keys ke banne ke kram me. Har key ko pehle `charge × its units / used` neeche round karke milta hai. Bache hue paise ek-ek karke un keys ko jaate hain jinka neeche round karne par sabse bada hissa kata; barabar ho to pehle bani key ko.
