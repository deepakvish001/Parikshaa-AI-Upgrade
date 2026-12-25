Ek bus depot ke paas table `df` hai jiske columns `bus` (bus number), `route` aur `seats` hain. Har bus number ek hi baar aata hai. Subah manager bus numbers bolta hai, aur unki rows **usi order mein** chahta hai jismein wo bolta hai.

**`call_list(df, asked)` likho.** Ek DataFrame return karo jisme `asked` ke har number ke liye ek row ho, usi order mein (number do baar bola jaaye to row do baar aayegi). Columns `bus`, `route`, `seats` hon, isi order mein, aur index phir se `0, 1, 2, …` ho. Har poochha gaya number table mein hai.

Program pehle column names print karta hai, phir har row uske index label ke saath.
