**Print exactly what the program below prints for the given students.** It calls `gate(x)` once for every student, in order. You write `gate(x)`; the program reads the input and calls it. You may write `gate` in any way you like, as long as the printed lines are the same.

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
