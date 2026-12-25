A hostel has lockers numbered `1` to `m - 1`. Only the lockers whose number has no common factor with `m` are **in use**. The warden picks a key `g` from `1` to `m - 1` and cleans lockers `g^1, g^2, g^3, …`, each taken as the remainder on division by `m`.

A key is **full** if this list reaches every locker in use and no other. Such a key is called a primitive root modulo `m`; for many `m` there is none.

**For each case print how many full keys exist, and the first full key at or after `x`.** If there is none from `x` to `m - 1`, take the smallest full key. If `m` has no full key, print `-1`.

Write the function `rotaKey(m, x)` (in Python and C: `rota_key`).
