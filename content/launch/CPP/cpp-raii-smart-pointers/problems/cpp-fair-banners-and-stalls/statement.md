A Diwali fair has `n` places for stalls and `m` sponsors. Every stall shows the banner of one sponsor, and **all stalls of a sponsor share one banner**. A banner is destroyed as soon as nobody holds it. If the sponsor is wanted again later, a **new** banner is made, with a new serial number and total `0`.

`Banner` and `Stall` are given. `Banner(int serial)` has `serial` and `long long total`. `Stall(shared_ptr<Banner>)` has `banner` and `long long sales`.

**Write the class `Fair`.** The fair owns its stalls with `unique_ptr<Stall>`.

- `Fair(int n, int m)`: all places are empty.
- `bool open(int p, int s)` opens a stall of sponsor `s` at place `p`. It returns `false` if the place is taken. New banners get serials `1, 2, 3, ...` in the order they are made.
- `long long close(int p)` removes the stall at `p` and returns its sales, or `-1` if the place is empty.
- `bool shift(int p, int r)` moves the stall from `p` to `r`, only if `p` is taken and `r` is empty.
- `bool sell(int p, int v)` adds `v` to the sales of the stall at `p` and to the total of its banner; `false` if the place is empty.
- `shared_ptr<Banner> banner(int s)` gives the living banner of sponsor `s`, or an empty pointer. It never makes one.

The program also has a photographer who can hold one banner, which keeps it alive.
