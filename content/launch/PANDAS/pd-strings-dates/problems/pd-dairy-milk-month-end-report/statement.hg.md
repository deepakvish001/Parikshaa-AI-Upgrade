Ek farm ki dairy likhti hai ki kitna doodh bheja. Ek din mein kai entries ho sakti hain, kai dino mein ek bhi nahi, aur notes date ke order mein nahi hain.

**`month_report(df)` likho.** `df` mein text column `date` (`YYYY-MM-DD`) aur poore numbers ka column `litres` hai. **Sabse purani entry ke month se sabse nayi entry ke month tak har calendar month** ke liye `(end, total, gap)` return karo:

- `end`: us month ka aakhri din, `YYYY-MM-DD` mein;
- `total`: us month ke litres;
- `gap`: month ki sabse baad wali entry `end` se kitne din pehle hai (aakhri din ki ho to 0), ya `None` agar month mein koi entry nahi.

Bina entry wala month bhi aata hai, total `0` ke saath. Months time order mein do.
