Ek editor ke paas `n` frames ki reel hai, har frame ki ek brightness. Wo frames copy nahi karti. Wo sirf ek **view** dekhti hai: paas paas ke frames ki ek run, jo `struct Slice { const int *ptr; int len; };` mein hai, jahan `ptr` uska pehla frame hai. Shuru mein view poori reel hai.

Do functions likho:

- `struct Slice cut(struct Slice s, int from, int count)`: `s` ke `count` frames ka view, uske `from`-th frame se shuru (1 matlab `s` ka pehla). Agar wahan se `s` mein kam frames hain to sirf wahi lo. Agar `from`, `s.len` se bada hai to result khaali hai.
- `long long total(struct Slice s)`: `s` ki brightness ka sum.

Inke aas paas ka program likha hua hai. Teen tarah ke commands hain:

- `1 from count`: view `cut(view, from, count)` ban jaata hai.
- `2 pos value`: poori reel ke frame `pos` ki brightness `value` ho jaati hai.
- `3`: view phir poori reel ban jaata hai.

Har command ke baad wo view print karta hai.
