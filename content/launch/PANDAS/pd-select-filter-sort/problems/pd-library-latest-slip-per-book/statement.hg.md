Library ka clerk har baar ek slip likhta hai jab kisi member ka kisi book par fine badalta hai. Table `slips` mein columns `slip` (likhne ke order mein 1, 2, 3, ...), `member`, `book` aur `fine` hain.

Ek member aur ek book ke liye sirf **sabse nayi** slip sahi hai. Usi member ke paas doosri books ho sakti hain, aur wahi book doosre members ke paas ja sakti hai.

**`latest_slips(slips)` likho.** `member` aur `book` ke har alag pair ke liye ek row return karo: us pair ki sabse nayi slip. Rows slip order mein rakho.
