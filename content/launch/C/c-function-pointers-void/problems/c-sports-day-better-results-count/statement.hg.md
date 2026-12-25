Sports day mein race aur long jump hai. Race ka result `struct Result { int time; int fouls; };` hai: chhota time behtar, aur barabar time par kam fouls. Long jump mein lambi distance behtar hai. Saari values koi bhi `int` ho sakti hain.

**Do functions likho.**

- `int byResult(const void *a, const void *b)`: do `Result` ka comparator, behtar pehle.
- `size_t edge(const void *base, size_t n, size_t size, const void *key, int (*cmp)(const void *, const void *), int past)`. `base` wale array mein `size` bytes ke `n` elements hain, `cmp` se pehle se sorted. `past = 0` par batao kitne elements `key` se pehle aate hain; `past = 1` par kitne `key` se pehle ya uske barabar hain.

Program dono arrays sort karta hai aur race aur jump dono ke liye `edge` call karta hai. Wo print karta hai ki poochhe gaye result se kitne behtar hain aur kitne barabar.
