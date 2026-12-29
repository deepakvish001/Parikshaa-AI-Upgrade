Class template `template <class T, int N> class Rack` likho, slots `0` se `N - 1`.

- Shuru mein har slot mein `T()` (numbers ke liye `0`, `string` ke liye khaali string).
- `put(i, x)`: `0 ≤ i < N` ho to slot `i` mein `x` rakho aur `true` do; warna kuch mat badlo, `false`.
- `get(i, out)`: `0 ≤ i < N` ho to `out` mein slot `i` daalo aur `true`; warna `false`.
- `slots()`: `N` lautaao.
- `sum()`: saare `N` slots slot `0` se aage jodo, `T` mein (strings jud jaati hain).
- `best()`: sabse badi value wala slot number; tie mein **sabse chhota** slot number.

Rack ki copy alag rack hai. Program `Rack<int, 7>` (`7` murgiyon ke ande), `Rack<long long, 100>` (`100` anaaj ki boriyan) aur `Rack<string, 4>` (`4` gaayon ke naam) use karta hai.
