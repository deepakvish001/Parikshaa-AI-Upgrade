Class `Dispatch` mein `static Comparator<Parcel> dispatchOrder()` likho. `Parcel` ke getters `id()`, `city()`, `priority()` (`1` sabse urgent) aur `weight()`.

Parcel `a`, `b` se pehle in rules se; har rule tabhi jab upar wale barabar hon:
1. chhoti `priority`;
2. alphabet mein pehle wali `city`;
3. kam `weight`;
4. chhota `id`.

Program waiting parcels tumhare comparator wale `TreeSet` mein rakhta hai, poochne par pehla bhejta hai, aur ant mein baaki dikhata hai.
