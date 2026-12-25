Hostel terrace ki chaabi gum hai. `n` students hain, roll `1` se `n`. Jis student se poochho, ya to uske paas chaabi hai, ya wo us student ka naam leta hai jise usne di thi.

**Function `findKey(ask, start)` likho.** `ask(roll)` ek **promise** return karta hai: us student ke paas chaabi ho to wo `0` ke saath fulfil hota hai, warna us roll ke saath jiska wo naam leta hai.

Pehle `start` se poochho, phir jiska naam liya gaya usse, aur aise hi aage. **Kisi student se do baar mat poochho**: agar bataya gaya roll pehle poochha ja chuka hai, to wahin ruk jao. Ek promise return karo jo chaabi wale ke roll ke saath fulfil ho, ya rukna pada to `-1` ke saath.
