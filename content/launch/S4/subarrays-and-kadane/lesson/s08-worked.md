Worked examples 1 to 3 are in the earlier sections. The 4th one reads its arrays from the input, so you can try your own. The first line gives the number of arrays. Each array comes as `n`, then `n` numbers.

The program prints the right answer with its days. Next to it, it prints what the `best = 0` bug says.

| array | numbers | right answer | bug |
|---|---|---|---|
| 1 | -1 4 -2 5 -9 3 | 7, days 2 to 4 | 7 |
| 2 | -4 -2 -7 -3 | -2, day 2 | 0 |
| 3 | -5 | -5, day 1 | 0 |
| 4 | 2000000000 2000000000 -1 2000000000 2000000000 | 7999999999, days 1 to 5 | 7999999999 |

On array 1 the bug looks fine. That is why it survives a few random tests. Arrays 2 and 3 expose it.

Array 4 has numbers above 2^31 - 1, so even 1 element needs `long long` in C++ and `long` in Java. The whole sum is close to 8 · 10^9.
