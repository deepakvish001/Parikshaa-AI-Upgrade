A film set's clapper board has 8 lamps, the low 8 bits of `lamps`. It runs this program:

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

**Print exactly what this program prints for the given input.** It is far too slow to run as it is when `n` is large. Write `void shoot(unsigned s, long long n, unsigned *end, unsigned long long *lit)`, which plays one input line; `main` calls it for the lines in order.
