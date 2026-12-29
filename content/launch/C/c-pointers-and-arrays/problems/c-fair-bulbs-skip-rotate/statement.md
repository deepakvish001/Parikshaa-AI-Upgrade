**Write the function**

```c
void spin(int *first, int m, int d, long long k);
```

A string has `n` bulbs; bulb `i` has colour `c_i`. A command `s d m k` picks `m` bulbs: the ones at places `s`, `s + d`, `s + 2d`, ..., `s + (m - 1)d` (places count from 1).

**The colours of these picked bulbs move `k` picked places to the right**, and a colour that falls off the last picked bulb comes back at the first one. A negative `k` moves them `-k` places to the left. All other bulbs keep their colour.

`first` points to the first picked bulb. Change the colours in place, with pointers. `main` reads the input, calls `spin` for each of the `q` commands and prints the final string.
