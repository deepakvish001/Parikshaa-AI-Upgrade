Chai wale ladke ko simulate karo jo orders batch karta hai, aur waiting time percentiles aur tray fill batao.

**`tray_report(arrive, cups, patience, trip)` likho.** `arrive` badhte order wala 1-D integer array hai (barabar values ho sakti hain): har ek ek cup. Tray mein `cups` cups; aana-jaana `trip` seconds. Ladka second 0 par counter par hai.

Jab wo counter par ho aur koi cup wait kar raha ho, wo pehle us pal nikalta hai jab

- `cups` cups wait kar rahe hon, **ya**
- sabse purana cup `patience` seconds ya zyada wait kar chuka ho.

Wo sabse purane cups leta hai, tray bharne tak. Jis second wo nikle usi second aaya order saath ja sakta hai. $s$ par nikla to $s + \text{trip}$ par wapas, aur usi second dobara nikal sakta hai. Cup ka wait = nikalne ka second − order ka second.

**Teen numbers return karo:**

1. waits ka 50th percentile,
2. 95th percentile,
3. average tray fill (tray par cups / `cups`, saari trips par).

$n$ waits ka $p$-th percentile badhte order mein jagah $\lceil p \cdot n / 100 \rceil$ (1 se) wala hai, koi averaging nahi. Input ko mat badalna.
