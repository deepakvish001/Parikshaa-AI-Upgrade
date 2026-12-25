Post office ki dispatch desk hamesha sabse urgent parcel pehle bhejti hai. Parcel ka ek `id`, `city`, `priority` (`1` sabse urgent) aur `weight` hota hai.

Parcel `a`, parcel `b` se pehle jaata hai in rules se, har rule tabhi lagta hai jab upar wale barabar hon:

1. chhoti `priority`;
2. alphabetical order mein pehle aane wali `city`;
3. kam `weight`;
4. chhota `id`.

**Class `Dispatch` mein method `static Comparator<Parcel> dispatchOrder()` likho.** `Parcel` mein getters `id()`, `city()`, `priority()` aur `weight()` hain.

Iske aas paas ka program likha hua hai. Wo waiting parcels ko tumhare comparator wale `TreeSet` mein rakhta hai, parcels add karta hai, kehne par pehla bhejta hai, aur end mein bache hue parcels list karta hai.
