**Ek class `LeaseQueue` likho jo blood test ke reports workers ko de, aur jis report ka worker samay par kaam poora na kare use dobara kisi ko de.**

Worker report ka PDF banata hai. Worker crash ho sakta hai, aur queue ko ye koi nahi batata. Isliye report sirf udhaar di jaati hai, `lease` seconds ke liye.

Program ek `LeaseQueue(lease)` banata hai aur chaar methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata.

- `add(now, name)` queue me nayi report daalta hai. Naam kabhi dobara nahi aata. Kuch lautana nahi hai.
- `take(now)` ek report udhaar deta hai aur pair `(name, receipt)` lautata hai. Receipt tumhari chuni hui koi bhi value hai; program use baad me tumhe wapas deta hai. Koi report free na ho to `None` lautao.
- `ack(now, receipt)` kehta hai ki is take ka kaam poora hua. Receipt abhi bhi valid ho to report hamesha ke liye hatao aur `True` lautao. Nahi to kuch mat badlo aur `False` lautao.
- `extend(now, receipt)` aur samay maangta hai. Receipt abhi bhi valid ho to uski lease ab `now + lease` par khatam hogi; `True` lautao. Nahi to kuch mat badlo aur `False` lautao.

**Lease.** Samay `t` par hue take ki lease `t + lease` par khatam hoti hai. Us pal se pehle receipt valid hai aur report free nahi hai. Theek us pal receipt hamesha ke liye invalid ho jaati hai aur report phir free ho jaati hai, chahe use abhi kisi aur ne na liya ho. Safal `ack` ke baad bhi receipt valid nahi rehti.

**Order.** `take` wo free report deta hai jo sabse pehle **add** hui thi. Yaani laut kar aayi report apni purani jagah par khadi hoti hai, apne baad add hui saari reports se aage.

**Java, C++ aur JavaScript me.**

- Java aur C++: `take` ek `Lent` lautata hai jisme `name` aur `receipt` hain, aur `None` ki jagah `null` (Java) ya `nullopt` (C++). Receipt ek `long` (`long long`) hai; uski value tum chunte ho.
- JavaScript: `take` `{ name, receipt }` ya `null` lautata hai. Receipt koi bhi value ho sakti hai.
