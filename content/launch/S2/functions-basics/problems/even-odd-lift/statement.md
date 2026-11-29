Sky Heights is a very tall tower in a puzzle city. It has floors above the ground and floors below it. The ground floor is floor `0`. The floors above it are `1`, `2`, `3` and so on. The basement floors are **negative**: `-1` is the first basement and `-3` is the third basement.

The tower has two lifts. The **EVEN lift** stops only at even floors. The **ODD lift** stops only at odd floors. Kavya sits at the front desk and tells every visitor which lift to take.

You get `t` floors. **For each floor, print `EVEN` if the EVEN lift stops there, or `ODD` if the ODD lift stops there.**

Write a function `isEven(n)` that returns `true` when `n` is even and `false` when `n` is odd. Use it for every floor, and let `main` print the word.

The ground floor `0` is even. A basement floor is even or odd in the same way as a floor above the ground: `-4` is even and `-3` is odd.
