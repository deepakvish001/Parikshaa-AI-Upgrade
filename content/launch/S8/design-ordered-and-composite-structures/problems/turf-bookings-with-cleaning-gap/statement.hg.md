Bookings aise lo ya cancel karo ki kisi bhi do ke beech kam se kam `gap` time units khaali rahein.

Booking `[start, end)` ground ko time `start` se `end` tak use karti hai, us aakhri time ko shaamil kiye bina. **Kisi bhi do bookings ke beech kam se kam `gap` time units khaali hone chahiye**.

- `book(start, end)`: nayi booking diary ki har booking se zaroori break rakhti hai to use save karo aur `1` lautao. Warna kuch save mat karo aur `0` lautao.
- `cancel(start)`: theek `start` se shuru hone wali booking mitao. Thi to `1` lautao, warna `0`.

**Class `TurfDiary` likho**, constructor `TurfDiary(gap)` aur ye do methods ke saath. Kisi call me har booking check nahi karni. C me constructor `diary_new` hai.
