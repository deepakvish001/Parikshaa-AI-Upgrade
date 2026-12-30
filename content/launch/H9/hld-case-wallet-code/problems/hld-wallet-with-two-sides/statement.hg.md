**Ek class `Ledger` likho jo saptahik haat ke wallet ke accounts ke beech paise bheje, har entry rakhe, aur ek bhi paisa na banaye na khoye.**

Program ek `Ledger(limit, rate)` banata hai. Amounts poore paise me hain; `rate` har 1000 par fee hai. Har account 0 se shuru hota hai. Paisa `bank` se aata hai, jo 0 se neeche ja sakta hai; `market` fees jama karta hai. Requests ke din kabhi peeche nahi jaate.

**`pay(key, day, giver, taker, amount)`** giver se `amount` leta hai. `market` ko fee milti hai, `amount * rate // 1000`, aur baaki taker ko. Giver `bank` ho to koi fee nahi, aur `"short"` aur `"limit"` check nahi hote. Warna is kram me mana karo:

- `"short"`: giver ke paas `amount` se kam hai.
- `"limit"`: giver ki is din ki payments ka jod, is payment ko milakar, `limit` se upar chala jaayega. Refunds is jod ko nahi badalte.

**`refund(key, day, paid, amount)`** payment `paid` ka `amount`, yaani uska hissa ya poora, uske giver ko lautata hai. `r` us payment ke refunds ka jod hai, isko milakar. Us payment ki `fee` me se `market` ko ab tak kul `fee * r // total` lautana hai; `total` us payment ka amount hai. Isme se jitna wo pehle nahi lauta chuka, utna `market` is refund me deta hai, aur `amount` ka baaki hissa us payment ka taker. Is kram me mana karo:

- `"unknown"`: `paid` kisi ho chuki payment ki key nahi hai; refund ki key bhi nahi chalegi.
- `"over"`: `r`, `total` se upar chala jaayega.
- `"short"`: taker ke paas apne hisse se kam hai.

**Keys sabse pehle dekho.** `pay` aur `refund` ki keys ek hi set me hain. Ho chuki request ki key kharch ho jaati hai. Wahi key usi method aur unhi values ke saath phir aaye (din alag ho sakta hai), to `"done"` lautao aur koi paisa mat hilao; warna `"clash"` lautao. Mana ki hui request kuch nahi likhti, aur uski key khaali rehti hai.

Jo request mana nahi hui, use poora karo aur `"done"` lautao.

**`balance(name)`** abhi ka balance lautata hai.

**`page(name, day)`** kisi bhi din ke liye poocha ja sakta hai, beete din bhi. Ye `(start, lines)` lautata hai: us din ke shuru hone se theek pehle ka balance, aur `(key, change)` ki list. Us din ki jis bhi payment ya refund ne is account ko badla, uski ek jodi, usi kram me jisme requests hui. `key` us request ki apni hai. 0 ka change list me nahi aata.

**Java, C++ aur JavaScript me.**

- Java aur C++: amounts aur balances `long` (`long long`) hain. `page` ek `Page` lautata hai jisme `start` aur `lines` hain: `Line` ki list, har ek me `key` aur `change`.
- JavaScript: `page` object `{ start, lines }` lautata hai, aur har line `{ key, change }` hai. `//` ki jagah `Math.floor` lo.
- `a // b` neeche round kiya hua bhaag hai: 0 ya usse bade poore numbers ke liye Java aur C++ me `a / b`, JavaScript me `Math.floor(a / b)`.
