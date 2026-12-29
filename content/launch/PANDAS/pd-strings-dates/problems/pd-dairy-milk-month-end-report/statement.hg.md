Dairy ke doodh ki entries ka month wise summary banao. Ek din me kai entries ho sakti hain, kai dino me ek bhi nahi, aur wo date ke order me nahi hain.

**`month_report(df)` likho.** `df` me text column `date` (`YYYY-MM-DD`) aur poore numbers ka column `litres` hai. **Sabse purani entry ke month se sabse nayi entry ke month tak har calendar month** ke liye `(end, total, gap)` nikaalo:

- `end`: us month ka aakhri din, `YYYY-MM-DD` me;
- `total`: us month ke litres;
- `gap`: month ki sabse baad wali entry `end` se kitne din pehle hai (aakhri din ki ho to 0), ya `None` agar month me koi entry nahi.

Bina entry wala month bhi aata hai, total `0` ke saath. **Months return karo** time order me.
