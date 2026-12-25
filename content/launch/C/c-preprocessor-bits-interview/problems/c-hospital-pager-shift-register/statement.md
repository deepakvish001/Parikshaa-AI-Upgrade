A hospital pager keeps the last 4 bytes it heard in one register. It runs this program:

```c
#define HIGH(r) (r >> 24)
#define LOW(r) (r & 255u)
#define MIX(r) HIGH(r) ^ LOW(r)

static uint32_t reg;
static unsigned long long alarms;

static void receive(unsigned b) {
    static unsigned long long count = 0;
    count++;
    reg = reg << 8 | b;
    if (count % 3 == 0 && (MIX(reg) & 1u))
        alarms++;
}

int main(void) {
    int t;
    scanf("%d", &t);
    while (t--) {
        unsigned b;
        long long k;
        scanf("%u %lld", &b, &k);
        for (long long i = 0; i < k; i++) receive(b);
        printf("%02X%02X%02X%02X %llu\n", reg & 255u, (reg >> 8) & 255u,
               (reg >> 16) & 255u, reg >> 24, alarms);
    }
}
```

**Print exactly what this program prints.** Each input line is a run of `k` equal bytes `b`, and `k` can be very large. Write `void receive_run(unsigned b, long long k)`, which leaves the global `reg` and `alarms` as `k` calls of `receive(b)` would.
