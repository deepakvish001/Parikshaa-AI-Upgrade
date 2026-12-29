A dish starts with `s` cells, and the number of cells **doubles** every hour. After `h` hours it has s · 2^h cells. You get `t` dishes, each with its own `s` and `h`. **For each dish, print the number of cells after `h` hours.**

Write a function `power(base, exp)` that returns base^exp with a loop: start from 1 and multiply by `base`, `exp` times. Do not use a library function like `pow`. Then the answer for a dish is `s * power(2, h)`.

After 0 hours nothing has changed yet, so the answer is just `s`. The answer is never more than 10^18.
