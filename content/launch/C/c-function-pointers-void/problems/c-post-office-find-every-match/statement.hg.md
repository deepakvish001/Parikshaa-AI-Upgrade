Ek post office mein token numbers (`int`) ka rack hai aur parcels ka rack hai, har parcel `struct Parcel { char town[12]; int weight; }`. Clerk teen sawaal poochhta hai: kaunse tokens kisi number ke barabar hain, kaunse parcels kam se kam ek limit jitne bhaari hain, aur kaunse parcels ek town jaate hain.

**Ek search likho jo teenon ke kaam aaye.**

`const void *findFrom(const void *base, size_t n, size_t size, size_t from, const void *key, int (*fits)(const void *item, const void *key))`

Ye position `from` ya uske baad (0 se ginti) ka pehla item lautata hai jiske liye `fits(item, key)` zero nahi hai. Aisa item na ho to `NULL` lautata hai, tab bhi jab `from`, `n` ya usse zyada ho. Teenon `fits` functions aur `main` likhe hue hain: `main` har hit ke baad `findFrom` phir call karta hai jab tak `NULL` na mile.
