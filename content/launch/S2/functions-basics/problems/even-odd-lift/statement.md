A tower has floors numbered `0` (ground), `1`, `2`, `3` and so on, and **negative** basement floors like `-1` and `-3`. The **EVEN lift** stops only at even floors and the **ODD lift** only at odd floors. You get `t` floors. **For each floor, print `EVEN` if the EVEN lift stops there, or `ODD` if the ODD lift stops there.**

Write a function `isEven(n)` that returns `true` when `n` is even and `false` when `n` is odd. Use it for every floor, and let `main` print the word.

The ground floor `0` is even. A basement floor is even or odd in the same way as a floor above the ground: `-4` is even and `-3` is odd.
