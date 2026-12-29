**`CountDownLatch` se class `Departure` likho**, taaki `k` coaches wali train tabhi chale jab **har coach check ho chuka ho**.

- `Departure(int k)`
- `void report(int coach, int faults)`: ek coach ki checking, `coach faults`. Checkers ise apne apne threads se call karte hain. Koi coach galti se dobara report ho sakta hai: sirf uski pehli report gini jaati hai.
- `long left()`: kitne coaches abhi check nahi hue.
- `int waitAndTotal() throws InterruptedException`: saare `k` coaches check hone tak rukta hai, phir pehli reports ke faults ka total return karta hai.

Iske aas paas ka program likha hua hai. Station master thread pehli report se pehle `waitAndTotal()` call karta hai.
