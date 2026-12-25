Club har bowling spell ka record rakhta hai. Clerk ko check karne ke liye har value record mein bharte hi announce hoti hai. Announcement ka order fix hai: **balls, phir runs, phir economy**.

Program mein `int note(const char* label, int value)` pehle se hai: wo label aur value print karta hai aur value return karta hai.

**Class `Spell` likho**, constructor `Spell(int runs, int overs, int extra)` ke saath. Dhyan do ki parameters ka order announcements se alag hai. Class mein hai:

- daali gayi balls: `overs * 6 + extra`, `balls` naam se announce;
- diye gaye runs, `runs` naam se announce;
- economy: per over runs guna 100, yaani `runs * 600 / balls` neeche round, ya balls na hon to `0`; `economy` naam se announce.

Har value `note` se exactly ek baar guzarti hai. Class mein `int economy() const` aur `int balls() const` bhi hain.

C++ members ko usi order mein bharta hai jisme wo **class mein declare** hain, us order mein nahi jisme tum initialiser list mein likhte ho.
