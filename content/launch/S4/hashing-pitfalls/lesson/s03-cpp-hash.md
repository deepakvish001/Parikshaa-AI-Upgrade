The fix is to make `hash(key)` something a test cannot plan for. 2 steps do it:

1. **Mix the bits.** splitmix64 takes a 64-bit number and scrambles it with 2 multiplications and 3 shifts, so keys that look alike (all multiples of 172933) get hashes that look random.
2. **Add a seed chosen at run time.** If the mixing were fixed, a hacker who reads your code could still compute keys that collide. Adding a number read from the clock when the program starts, before mixing, makes every run use a different hash.

```cpp
struct SafeHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long SEED = chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + SEED);
    }
};
unordered_map<long long, int, SafeHash> cnt;
```

The third template argument tells the map to use `SafeHash`. The `static` seed is read once, on the first call. In worked example 1 the fullest bucket with `SafeHash` held a handful of keys instead of 85500.

**`reserve(n)`** sets up enough buckets for n keys before you insert, so the map does not rehash again and again while it grows. It saves time on every test. It is **not** a defence on its own: with the plain hash, `reserve` still picks a prime from the same list, and a test can use multiples of that prime. Use both: `SafeHash` against attacks, `reserve` for speed.

**When to skip hashing.** If a problem has open hacks, or you are unsure about your hash, a structure with a worst-case guarantee is safer:

- `map<long long, int>` costs O(log n) per operation, always. For 2 · 10^5 operations that is about 4 · 10^6 steps.
- **Sort and scan** counts equal values in O(n log n), with no hash at all, and is often the fastest.
- If the values are small (up to about 10^7), an array of counts beats every map.

For a `pair<int, int>` key, `std::hash<pair>` does not exist, so `unordered_map<pair<int,int>, int>` does not compile. Either pack the pair into 1 `long long` (section 5) and use `SafeHash`, or write a hash struct for the pair that packs and mixes.
