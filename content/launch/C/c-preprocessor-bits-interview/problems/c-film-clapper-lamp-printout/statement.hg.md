Film set ke clapper board par 8 lamps hain, `lamps` ke neeche wale 8 bits. Wo ye program chalata hai:

```c
#define WIDTH 8
#define TOP 1u << WIDTH - 1
#define PICK(x) x % 5

static unsigned lamps;

static void clap(void) {
    static unsigned long long take = 0;
    unsigned spot = PICK(take + 5);
    take++;
    lamps ^= 1u << (spot % 8u);
    if (lamps & TOP) lamps ^= 3u;
}

int main(void) {
    int t;
    scanf("%d", &t);
    while (t--) {
        unsigned s;
        long long n;
        unsigned long long lit = 0;
        scanf("%u %lld", &s, &n);
        lamps = s;
        for (long long i = 0; i < n; i++) {
            clap();
            for (int b = 0; b < 8; b++) lit += (lamps >> b) & 1u;
        }
        printf("%u %llu\n", lamps, lit);
    }
}
```

**Diye gaye input par ye program jo print karta hai, bilkul wahi print karo.** `n` bada ho to ise jaisa hai waisa chalana bahut dheema hai. `void shoot(unsigned s, long long n, unsigned *end, unsigned long long *lit)` likho, jo ek input line chalata hai; `main` use lines ke order mein call karta hai.
