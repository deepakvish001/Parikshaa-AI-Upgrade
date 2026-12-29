Hospital beds ke liye **enum `BedState` aur do functions likho**. `n` beds mein har ek `FREE`, `TAKEN`, `CLEANING` ya `CLOSED` hai, aur shuru mein sab `FREE`. Har event ek bed ke liye hota hai:

- `a` admit: `FREE` se `TAKEN`
- `d` discharge: `TAKEN` se `CLEANING`
- `c` cleaned: `CLEANING` se `FREE`
- `r` repair: `FREE` ya `CLEANING` se `CLOSED`
- `o` open: `CLOSED` se `CLEANING`

Jo event bed ki state par fit nahi hota wo refuse hota hai aur kuch nahi badalta.

Enum mein `FREE`, `TAKEN`, `CLEANING`, `CLOSED` isi order mein hain aur ant mein `STATE_COUNT` hai, yaani states ki ginti. `int applyEvent(BedState *bed, char event)` bed ko badalta hai aur `1` return karta hai, ya event refuse ho to `0`. `const char *stateName(BedState s)` naam capital letters mein return karta hai. Starter mein enum galat order mein hai. Baaki program likha hua hai.
