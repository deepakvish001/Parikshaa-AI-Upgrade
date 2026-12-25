Ek dairy farm mein gaay ki pehchaan uska shed number aur tag number `(shed, tag)` hai. Herd mein do gaayon ke dono same nahi hote. Har gaay ka aaj ka doodh litres mein hai.

**Class `Cow implements Comparable<Cow>` likho**, constructor `Cow(int shed, int tag, int litres)` aur fields `int shed`, `int tag`, `int litres` ke saath.

- Do `Cow` objects **equal** hain jab shed, tag aur litres teeno same hon. `hashCode` isse match kare.
- Order: zyada litres pehle; phir chhota shed; phir chhota tag. `compareTo` `0` **tabhi** return kare jab `equals` `true` ho.

**Class `Herd` likho**, constructor `Herd()` aur ye methods:

- `boolean add(int shed, int tag, int litres)`: gaay `(shed, tag)` pehle se ho to `false`.
- `boolean milk(int shed, int tag, int litres)`: aaj ke litres set karo. Aisi gaay na ho to `false`.
- `boolean move(int shed, int tag, int newShed)`: gaay `newShed` mein jaati hai, tag aur litres wahi rehte hain. Gaay na ho, ya `(newShed, tag)` bhari ho (tab bhi jab `newShed`, `shed` ke barabar ho), to `false`.
- `boolean gone(int shed, int tag)`: gaay hatao. Na ho to `false`.
- `Cow best()`: order ki pehli gaay, khali herd ke liye `null`.

`main` likha hua hai. `twin` command par wo do `Cow` objects ko `HashSet` aur `TreeSet` dono mein daalta hai aur dono ke size print karta hai.
