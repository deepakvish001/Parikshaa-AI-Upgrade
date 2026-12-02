The same plan fails in different ways in the 2 languages. These are the traps that cost the most marks in S4.

**C++ traps**

- **`map[key]` inserts.** Reading `m[key]` for a missing key adds it with 0. Use `m.count(key)` or `m.find(key)` when you only want to look.
- **A comparator must be strict.** Return `a < b` (or `a > b`), never `a <= b`. Break ties with a second key, such as the name.
- **The `unordered_map` hack.** On Codeforces, other people can send tests made against the default hash. Add a hash with a random salt, as the program below does, or use `map`.
- **`1 << 40` and the 64-bit cast.** Write `1LL << 40`, and `(long long) a * b` with the cast on the first factor.
- **`/` and `%` round toward zero.** `-7 / 2` is -3, and `-7 % 2` is -1. For the floor, or for a value mod m that is never negative, fix the sign yourself: `((x % m) + m) % m`.

**Java traps**

- **`Arrays.sort(int[])` and anti-quicksort.** Shuffle the array before you sort it, or sort an `Integer[]` or an `ArrayList<Integer>` instead.
- **`Integer ==`.** Use `a.equals(b)`, or compare `int` values. `==` on 2 `Integer` objects is true only from -128 to 127.
- **`HashMap` boxing.** `HashMap<Long, Integer>` is slow and big. Count with `merge(key, 1, Integer::sum)`, read with `getOrDefault(key, 0)`, and use an `int[]` when the values are small.
- **`(long) a * b`, not `(long) (a * b)`.** The second one multiplies in `int` and casts the wrong value. And `1 << 40` in Java is not an error: it quietly gives 256. Write `1L << 40`.
- **`Math.floorDiv` and `Math.floorMod`** give the floor and a mod that is never negative, where `/` and `%` round toward zero.

The program below shows each trap with its fix. Both versions print the same 8 lines.
