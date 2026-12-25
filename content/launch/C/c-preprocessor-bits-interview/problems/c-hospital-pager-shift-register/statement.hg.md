Hospital ka pager pichhle 4 suni hui bytes ek register mein rakhta hai. Wo ye program chalata hai:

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

**Ye program jo print karta hai bilkul wahi print karo.** Har input line `k` ek jaisi bytes `b` ka run hai, aur `k` bahut bada ho sakta hai. `void receive_run(unsigned b, long long k)` likho, jo global `reg` aur `alarms` ko waise chhode jaise `receive(b)` ko `k` baar call karne par hote.
