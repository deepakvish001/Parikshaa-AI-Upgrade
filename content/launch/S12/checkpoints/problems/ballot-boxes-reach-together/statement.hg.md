Counting ke din ballot box district office tak aisi roads se jaate hain jo ek tree banati hain. Jagah `1` district office hai. Baaki har jagah `i` se uske parent `p` tak ek road hai, jisme `t` minute lagte hain. Jis jagah ka koi child nahi, wo **booth** hai.

Har booth se ek box minute `0` par nikalta hai aur office ki taraf jaata hai. Collector chahta hai ki **saare booths ke box ek hi minute par pahunchein**. Tum road ko dheema kar sakte ho: jagah `i` wali road par `0` se `c` tak koi bhi poora number of minutes jod sakte ho. Us road se jaane wale saare box utne hi dheeme hote hain.

**Saari roads par jode gaye minutes ka sabse chhota total batao, ya -1 agar boxes ek saath pahunch hi nahi sakte.** Har road ke jode gaye minutes ek hi baar gine jaate hain, chahe us par kitne bhi box chalein.

Function `extraMinutes(n, parent, t, c)` likho (Python aur C me: `extra_minutes`) jo ye number lautaye.
