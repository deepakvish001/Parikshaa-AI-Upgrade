Ek telecom tower spam callers ko block karna chahta hai. Uske paas `b` spam numbers ki list hai aur `g` asli customers ke numbers ki list. Har number digits ki ek string hai.

Ek **rule** digits ki ek string hai jiski length **kam se kam** `m` ho. Wo har us number ko block karta hai jo us string se shuru hota hai. String poora number bhi ho sakti hai.

Har spam number kisi rule se block hona chahiye. Koi customer number block nahi hona chahiye.

**Sabse kam kitne rules chahiye ye batao, ya `-1` agar ho hi nahi sakta.**

Function `fewestRules(spam, good, m)` likho (Python aur C me: `fewest_rules`) jo ye lautaye.
