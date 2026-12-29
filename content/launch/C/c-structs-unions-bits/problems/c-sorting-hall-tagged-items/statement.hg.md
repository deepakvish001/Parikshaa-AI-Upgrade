Post items ki fee nikaalne aur pack karne wale **teen functions likho**. Item letter, parcel ya money order hota hai; teeno ek `union` share karte hain, aur tag batata hai ki kaunsa asli hai:

```c
typedef enum { LETTER, PARCEL, MONEY } Kind;
typedef struct { int l, w, h; } Box;
typedef struct {
    Kind kind;
    union {
        struct { int grams; } letter;
        struct { Box size; int grams; } parcel;
        long long rupees;
    } u;
} Item;
```

Fees rupees mein: **letter** har shuru hue 20 grams ke 5 deta hai. **Parcel** par uske `grams` aur `l * w * h / 5` (poora hissa) mein se bada wala lagta hai, aur har shuru hue 500 ke 40. **Money order** 10 aur `rupees / 50` (poora hissa) deta hai.

- `long long fee(const Item *it)` fee return karta hai.
- `long long quote(const Item *it, int grams)` wo fee return karta hai jo item `grams` wazan ka **hota** to deta. Item badalna nahi chahiye. Money order ki fee grams par nirbhar nahi.
- `void pack(Item *it, Box b)` **letter** ko box mein daalta hai: wo size `b` ka parcel ban jaata hai, grams wahi. Baaki items nahi badalte.

`n` items hain.
