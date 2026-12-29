Aise comparators likho jo case ignore karke parcels aur town names sort karein, aur town ki position dhoondho.

`n` parcels hain, har ek `struct Parcel { char town[12]; int priority; int id; }`, aur `m` beat towns. Capital aur small letters ka kahin farak nahi: `Pune` aur `pUNE` ek hi town hai. Program na parcels hilata hai na names; wo **pointers ke arrays** sort karta hai: `struct Parcel *view[]` aur `const char *beat[]`.

**Ye chaar functions likho.**
- `int cmpText(const char *a, const char *b)`: `strcmp` jaisa compare, par case ignore karke.
- `int cmpBeat(const void *a, const void *b)`: `beat` par `qsort` ke liye; `cmpText` ka order.
- `int cmpParcel(const void *a, const void *b)`: `view` par `qsort` ke liye; town (`cmpText`), phir **zyada priority pehle**, phir chhota `id`.
- `int beatOf(const char **beat, int m, const char *town)`: sorted `beat` mein town ki position (0 se), ya `-1`.

`main` dono arrays sort karta hai, har beat town ke parcels ginta hai aur sawaalon ke jawab deta hai.
