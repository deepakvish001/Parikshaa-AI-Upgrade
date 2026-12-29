`static TreeMap<String, Card> paySheet(List<Row> rows)` likho: har worker name ka ek card, names badhte order mein. Har row kaam ka ek din hai: name, scene number, pay. Ek naam kai rows mein ho sakta hai.

`Card(int first, int last, int days, long total)` mein: list mein us naam ki **pehli row** ka scene, **aakhri row** ka scene, uski rows ki ginti aur pay ka sum. "Pehli" aur "aakhri" rows ka order hai, scene numbers ka size nahi.

Records `Row(String name, int scene, int pay)` aur `Card`, aur printing, likhe hue hain.
