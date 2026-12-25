#include <stdio.h>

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

long long fee(const Item *it) {
    switch (it->kind) {
    case LETTER:
        return (it->u.letter.grams + 19) / 20 * 5LL;
    case PARCEL: {
        Box b = it->u.parcel.size;
        int bulk = b.l * b.w * b.h / 5;
        int g = it->u.parcel.grams > bulk ? it->u.parcel.grams : bulk;
        return (g + 499) / 500 * 40LL;
    }
    default:
        return 10 + it->u.rupees / 50;
    }
}

long long quote(const Item *it, int grams) {
    Item *copy = (Item *)it;
    if (copy->kind == LETTER) copy->u.letter.grams = grams;
    else if (copy->kind == PARCEL) copy->u.parcel.grams = grams;
    return fee(copy);
}

void pack(Item *it, Box b) {
    if (it->kind != LETTER) return;
    int grams = it->u.letter.grams;
    it->u.parcel.size = b;
    it->u.parcel.grams = grams;
    it->kind = PARCEL;
}

static Item items[1000];

static long long totalFees(int n) {
    long long sum = 0;
    for (int i = 0; i < n; i++) sum += fee(&items[i]);
    return sum;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) {
        char c;
        Item *it = &items[i];
        scanf(" %c", &c);
        if (c == 'L') {
            it->kind = LETTER;
            scanf("%d", &it->u.letter.grams);
        } else if (c == 'P') {
            Box *b = &it->u.parcel.size;
            it->kind = PARCEL;
            scanf("%d %d %d %d", &b->l, &b->w, &b->h, &it->u.parcel.grams);
        } else {
            it->kind = MONEY;
            scanf("%lld", &it->u.rupees);
        }
    }
    while (q--) {
        char c;
        int i, g;
        Box b;
        scanf(" %c", &c);
        if (c == 'T') {
            printf("%lld\n", totalFees(n));
            continue;
        }
        scanf("%d", &i);
        if (c == 'F') {
            printf("%lld\n", fee(&items[i - 1]));
        } else if (c == 'Q') {
            scanf("%d", &g);
            printf("%lld\n", quote(&items[i - 1], g));
        } else {
            scanf("%d %d %d", &b.l, &b.w, &b.h);
            pack(&items[i - 1], b);
        }
    }
    printf("%lld\n", totalFees(n));
    return 0;
}
