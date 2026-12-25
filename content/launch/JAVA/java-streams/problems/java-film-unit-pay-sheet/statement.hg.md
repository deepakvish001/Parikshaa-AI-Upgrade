Ek film unit kaam ke har din ke liye ek row likhti hai: worker ka naam, scene number aur us din ki pay. Ek naam kai rows mein aa sakta hai.

Har worker ka ek `Card(int first, int last, int days, long total)` chahiye: list mein unki **pehli row** ka scene, list mein unki **aakhri row** ka scene, unki rows ki ginti aur unki pay ka jod. "Pehli" aur "aakhri" ka matlab rows ka order hai, scene numbers ka size nahi.

**Method `paySheet` likho.** `static TreeMap<String, Card> paySheet(List<Row> rows)` har naam ka ek card return karta hai, naam badhte order mein. Records `Row(String name, int scene, int pay)` aur `Card` pehle se likhe hain, printing bhi.
