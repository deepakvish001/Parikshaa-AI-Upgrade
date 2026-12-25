Hostel gate par ye C program chalta hai. Wo har student ke liye order mein ek baar `gate(x)` call karta hai:

```c
#define BIGGER(a, b) ((a) > (b) ? (a) : (b))

int token(void) {
    static int t = 0;
    t = t + 1;
    return t;
}

int halvings(int n) {
    static int steps = 0;
    if (n > 0) {
        steps++;
        halvings(n / 2);
    }
    return steps;
}

void gate(int x) {
    int shown = BIGGER(token(), x);
    int k = x % 50;
    int top = BIGGER(k++, 20);
    printf("%d %d %d %d\n", shown, top, k, halvings(x));
}
```

**Diye gaye students ke liye wahi print karo jo ye program print karta hai.** Tumhe `gate(x)` likhna hai; program input padhta hai aur use call karta hai. `gate` kisi bhi tarah likh sakte ho, bas print hui lines wahi honi chahiye.
