Write the class `Fair`, where **all stalls of a sponsor share one banner**. A banner is destroyed as soon as nobody holds it; if the sponsor is wanted again, a **new** banner is made, with a new serial and total `0`.

Given: `Banner(int serial)` with `serial` and `long long total`; `Stall(shared_ptr<Banner>)` with `banner` and `long long sales`. The fair owns stalls with `unique_ptr<Stall>`.

- `Fair(int n, int m)`: `n` places, all empty, and `m` sponsors.
- `bool open(int p, int s)`: open a stall of sponsor `s` at place `p`; `false` if taken. New banners get serials `1, 2, 3, ...` in order of making.
- `long long close(int p)`: remove the stall at `p` and return its sales, or `-1` if empty.
- `bool shift(int p, int r)`: move from `p` to `r`, only if `p` is taken and `r` empty.
- `bool sell(int p, int v)`: add `v` to the stall's sales and its banner's total; `false` if empty.
- `shared_ptr<Banner> banner(int s)`: the living banner of `s`, or an empty pointer. It never makes one.

A photographer in the program can hold one banner, which keeps it alive.
