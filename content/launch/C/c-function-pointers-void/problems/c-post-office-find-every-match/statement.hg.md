**Ek search likho jo kisi bhi array par chale:**

`const void *findFrom(const void *base, size_t n, size_t size, size_t from, const void *key, int (*fits)(const void *item, const void *key))`

Ye position `from` ya uske baad (0 se ginti) ka pehla item lautata hai jiske liye `fits(item, key)` zero nahi hai. Aisa item na ho to `NULL` lautata hai, tab bhi jab `from`, `n` ya usse zyada ho.

Ye teen sawaalon ke kaam aata hai: kaunse tokens (`int`) kisi number ke barabar hain, kaunse parcels `struct Parcel { char town[12]; int weight; }` kam se kam ek limit jitne bhaari hain, aur kaunse parcels ek town jaate hain. Teenon `fits` functions aur `main` likhe hue hain: `main` har hit ke baad `findFrom` phir call karta hai jab tak `NULL` na mile.
