**`Menu`, `Kitchen` aur `Cashier` se shared global state nikaalo**, taaki ek program mein kai restaurants chal sakein.

Starter mein teeno classes `Shared` ke static fields padhti aur likhti hain. Ek restaurant ke liye ye chalta hai. Doosre ke aate hi daam, waiting dishes aur paisa aapas mein gadbad ho jaate hain. Ab constructors ko wo milta hai jo har object ko chahiye.

`Till` interface diya hua hai. Usme ek method hai, `charge(table, rupees)`.

- `Menu()`:
  - `setPrice(dish, rupees)` dish jodta hai ya uska daam badalta hai.
  - `remove(dish)` use menu se hatata hai; wahan na ho to `false`.
  - `price(dish)` daam return karta hai, dish menu par na ho to `-1`.
- `Cashier()` ek `Till` hai:
  - `charge(table, rupees)` table ke baaki paise mein jodta hai.
  - `due(table)` table ke baaki paise return karta hai, jis table par kabhi charge nahi hua uske liye `0`.
  - `pay(table)` table ke baaki paise return karta hai, unhe cash mein jodta hai aur table ko `0` karta hai.
  - `cash()` ab tak mila saara paisa return karta hai.
- `Kitchen(menu, till, size)`:
  - `order(table, dish)` `unknown` return karta hai agar dish abhi menu par nahi, warna `full` agar `size` dishes waiting hain, warna use queue ke aakhir mein rakhkar `ok` return karta hai. **Daam isi pal ka hai**, menu baad mein kuch bhi kahe.
  - `cookNext()` pehli waiting dish leta hai, uska daam uski table par ek baar charge karta hai, aur text `table dish` return karta hai, jaise `4 poha`; kuch waiting na ho to `-`.
  - `cancel(table)` us table ki waiting dishes hatata hai aur unki ginti return karta hai. Unka charge nahi hota. Baaki apne kram mein rehti hain.
  - `waiting()` batata hai ki kitni dishes waiting hain.

Do kitchens ko ek hi menu ya ek hi till diya ja sakta hai. Program ke paas apna ek `Till` bhi hai. Python mein methods `set_price` aur `cook_next` hain.
