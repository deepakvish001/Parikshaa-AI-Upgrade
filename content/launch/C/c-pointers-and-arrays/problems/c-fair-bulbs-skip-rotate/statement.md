The village fair hangs one long string of `n` coloured bulbs. Bulb `i` has colour `c_i`. The electrician gives `q` commands `s d m k`. A command picks `m` bulbs: the ones at places `s`, `s + d`, `s + 2d`, ..., `s + (m - 1)d` (places count from 1).

**The colours of these picked bulbs move `k` picked places to the right**, and a colour that falls off the last picked bulb comes back at the first one. A negative `k` moves them `-k` places to the left. All other bulbs keep their colour.

**Write the function**

```c
void spin(int *first, int m, int d, long long k);
```

`first` points to the first picked bulb. Change the colours in place, with pointers. `main` reads the input, calls `spin` for every command and prints the final string.
