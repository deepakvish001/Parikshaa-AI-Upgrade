**`auditLedger(entries)` likho.** `entries` **strings** ka array hai, har ek paise ka poora number, positive ya negative, 30 tak digits wala. Teen strings ka array return karo:

1. saari entries ka exact total;
2. sabse badi entry, exact;
3. kitni entries safe **nahi** hain, yaani `9007199254740991` se upar ya `-9007199254740991` se neeche.

Aam JavaScript number poore numbers ko exact sirf `-(2^53 - 1)` se `2^53 - 1` tak rakhta hai (yahi **safe** wale hain); `2^53 - 1` yaani `9007199254740991`.

Function ke aas paas ka program teeno strings ek line mein print karta hai.
