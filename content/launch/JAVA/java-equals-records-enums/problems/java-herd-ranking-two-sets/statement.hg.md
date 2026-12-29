`Cow implements Comparable<Cow>` aur class `Herd` likho, jo aaj ke doodh se cows ko rank kare. Cow `(shed, tag)` se pehchani jaati hai; do cows ke dono same nahi.

`Cow(int shed, int tag, int litres)` ke fields `int shed`, `int tag`, `int litres`.
- Do cows **equal** hain jab shed, tag aur litres teeno same hon; `hashCode` bhi match kare.
- Order: zyada litres pehle; phir chhota shed; phir chhota tag. `compareTo` `0` **theek tabhi** de jab `equals` `true` ho.

`Herd()` mein:
- `boolean add(int shed, int tag, int litres)`: cow `(shed, tag)` pehle se ho to `false`.
- `boolean milk(int shed, int tag, int litres)`: aaj ke litres set karo; cow na ho to `false`.
- `boolean move(int shed, int tag, int newShed)`: `newShed` mein le jao, tag aur litres wahi. Cow na ho, ya `(newShed, tag)` bhara ho (`newShed`, `shed` ke barabar ho tab bhi), to `false`.
- `boolean gone(int shed, int tag)`: cow hatao; na ho to `false`.
- `Cow best()`: order mein pehli cow, ya khaali ho to `null`.

`main` likha hua hai; uski `twin` command do cows ko `HashSet` aur `TreeSet` mein daal kar dono sizes print karti hai.
