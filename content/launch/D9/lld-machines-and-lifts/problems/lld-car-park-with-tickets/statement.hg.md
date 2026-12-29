**`HourlyFee` aur `CarPark` classes likho**: ek car park jo spot dhoondta hai, ticket deta hai aur fee nikalta hai.

Teen size hain, chhote se bade: `bike`, `car`, `truck`. Gaadi apne size ke ya usse bade spot mein aa jaati hai.

`FeeRule` interface diya hua hai: `fee(size, minutes)` itni der ruki gaadi ke rupaye return karta hai.

`HourlyFee(freeMinutes, rates)`: `rates` size se ek ghante ke rupaye ka map hai. `freeMinutes` tak rukna `0` ka hai. Usse zyada rukne par **poore** samay ke har shuru hue ghante ka rate lagta hai. Program apna map baad mein badalta rehta hai; `HourlyFee` wahi rates rakhta hai jinse wo bana tha.

`CarPark(feeRule)` bina levels ke shuru hota hai.

- `addLevel(bikes, cars, trucks)`: naya khula level jisme har size ke itne spot hain. Uska number return karta hai: `1`, `2`, `3` aur aage.
- `closeLevel(level)`, `openLevel(level)`: `false` jab aisa level na ho ya wo pehle se waisa ho. Band level par koi gaadi nahi bheji jaati; andar wali rehti hain aur jaa sakti hain.
- `setFeeRule(rule)`: ab se aane wali gaadiyon ke liye. **Jo pehle se andar hai wo us rule se deti hai jiske neeche wo aayi thi.**
- `park(plate, size, minute)`: ticket number return karta hai, ya `0` jab ye plate pehle se andar ho ya koi spot fit na ho. Tickets `1`, `2`, `3` aur aage ginte hain; mana karne par number kharch nahi hota. Kisi bhi khule level par khaali sabse chhote size ka spot jo fit ho, wo liya jaata hai, aur usme sabse neeche ka level.
- `leave(ticket, minute)`: spot khaali karta hai aur **gaadi** ke size ki fee return karta hai, spot ke size ki nahi. `-1` jab andar kisi gaadi ka ye ticket na ho.
- `where(plate)`: level aur spot ka size, jaise `2 car`, ya `none`.
- `free(size)`: khule levels par theek isi size ke kitne spot khaali hain.

Program ke paas ek saath kai car park hain, aur apna ek rule, `FlatFee`.

Python mein naam `add_level`, `close_level`, `open_level` aur `set_fee_rule` hain.
