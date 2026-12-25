Ek farm janwaron ka feed boriyon mein rakhta hai. Har delivery mein item ka naam, ek **last day** aur boriyon ki ginti hoti hai. Sabse nazdeek last day wala feed pehle use hota hai.

**Class `Store` likho** jisme ye methods hon:

- `void in(String item, int day, int count)` boriyan jodta hai. Same item aur same last day wali boriyan saath rakhi jaati hain.
- `int use(String item, int count)` zyada se zyada `count` boriyan leta hai, nazdeek last day pehle, aur batata hai kitni le paya.
- `int spoil(int day)` har item ki wo saari boriyan phenkta hai jinka last day `day` se **pehle** hai, aur ginti deta hai.
- `int stock(String item)` item ki bachi boriyan deta hai (anjaan item ke liye `0`).

Baad ki delivery ka last day pichhle `spoil` se bhi kam ho sakta hai; wo agle `spoil` tak rehta hai.
