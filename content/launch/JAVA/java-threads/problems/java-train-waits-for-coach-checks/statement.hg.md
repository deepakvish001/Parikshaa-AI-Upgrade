`k` coaches wali train tabhi chal sakti hai jab **har coach check ho chuka ho**. Checkers apne apne threads se `coach faults` report karte hain. Koi coach galti se dobara report ho sakta hai: sirf uski pehli report gini jaati hai.

**`CountDownLatch` se class `Departure` likho:**

- `Departure(int k)`
- `void report(int coach, int faults)`: ek coach ki checking.
- `long left()`: kitne coaches abhi check nahi hue.
- `int waitAndTotal() throws InterruptedException`: saare `k` coaches check hone tak rukta hai, phir pehli reports ke faults ka total return karta hai.

Iske aas paas ka program likha hua hai. Station master thread pehli report se pehle `waitAndTotal()` call karta hai.
