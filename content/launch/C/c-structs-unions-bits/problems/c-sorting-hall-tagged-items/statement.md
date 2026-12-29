**Write three functions** that charge and repack post items. An item is a letter, a parcel or a money order; the three share one `union`, with a tag saying which is real:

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

Fees, in rupees: a **letter** pays 5 for every started 20 grams. A **parcel** is charged on the larger of its `grams` and `l * w * h / 5` (whole part), and pays 40 for every started 500. A **money order** pays 10 plus `rupees / 50` (whole part).

- `long long fee(const Item *it)` returns the fee.
- `long long quote(const Item *it, int grams)` returns the fee the item **would** pay if it weighed `grams`. The item must not change. A money order's fee does not depend on grams.
- `void pack(Item *it, Box b)` puts a **letter** into a box: it becomes a parcel of size `b` with the same grams. Other items do not change.

There are `n` items.
