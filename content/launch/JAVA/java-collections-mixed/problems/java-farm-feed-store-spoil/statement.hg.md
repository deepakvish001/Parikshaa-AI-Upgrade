Jaanwaron ke chaare ki boriyon ke liye class `Store` likho. Har delivery mein item name, **last day** aur boriyon ki ginti hoti hai. Sabse paas wale last day wala chaara pehle use hota hai.

- `void in(String item, int day, int count)`: boriyan jodo. Same item aur same last day wali boriyan saath rakhi jaati hain.
- `int use(String item, int count)`: `count` tak boriyan lo, sabse paas wala last day pehle, aur kitni le paaye wo lautaao.
- `int spoil(int day)`: har item ki wo saari boriyan phenk do jinka last day `day` se **pehle** hai, aur kitni phenki wo lautaao.
- `int stock(String item)`: us item ki bachi boriyan (anjaan item ke liye `0`).

Baad ki delivery ka last day purane `spoil` se neeche ho sakta hai; wo agle `spoil` tak rahti hai.
