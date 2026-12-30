**Ek class `Ledger` likho jo gaon ke bachat group ki paise ki book rakhe, taaki server crash hone par koi transfer na khoye, na aadha ho, na double ho.**

Ek transfer 2 entries me likha jaata hai: `[giver, -amount]` aur `[taker, amount]`. Kisi naam ka balance uski entries ka jod hai, aur koi entry na ho to 0.

Program `Ledger(disk)` banata hai, shuru me aur har crash ke baad phir se. **Crash ke baad sirf disk bachti hai**; object ka sab kuch kho jaata hai. Tumhara `__init__` disk padh sakta hai.

- `disk.lines()` saari saved lines lautata hai, sabse purani pehle, har ek `[id, entries]` ki tarah.
- `disk.append(id, entries)` ek line save karta hai, jisme ek ya zyada entries ki list hoti hai. Line poori save hoti hai ya bilkul nahi.

2 methods likho:

- `transfer(id, giver, taker, amount)` `ok` ya `short` lautata hai.
  - Transfer `id` book me pehle se ho, to `ok` lautao aur kuch append mat karo. Repeat me giver, taker aur amount hamesha wahi hote hain.
  - Giver ka balance `amount` se kam ho, to `short` lautao aur kuch append mat karo. Wahi `id` baad me phir aa sakti hai, aur tab balance phir se check hota hai. Sirf `bank` naam 0 se neeche ja sakta hai; wo kabhi short nahi hota.
  - Nahi to transfer likho aur `ok` lautao.
- `balance(name)` balance lautata hai.

**Crash** sirf `transfer` ke andar aata hai, uske pehle `append` par: line save hone se theek pehle, ya theek baad. Call tab bina jawab ke khatam hoti hai, aur us jagah ke baad kuch nahi chalta. Use catch mat karo. Member wahi transfer phir bhej sakta hai, input ki ek nayi line se.

**Java, C++ aur JavaScript me.**

- `__init__` ki jagah constructor hai.
- Java aur C++: har entry ek `Entry` hai jisme `name` aur `amount` hain, aur har saved line ek `Line` hai jisme `id` aur `entries` hain. Amounts aur balances `long` (`long long`) hain.
- JavaScript: entries aur lines arrays hain, bilkul jaise upar likhe hain.
- C++: `Disk& disk` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
