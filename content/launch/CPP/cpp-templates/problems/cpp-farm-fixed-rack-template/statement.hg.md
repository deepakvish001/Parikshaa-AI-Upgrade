Ek farm mein fixed slots wale racks hain: `7` murgiyon ke andon ka rack, anaaj ki `100` boriyon ka rack, aur `4` gaayon ke naam ka rack. Slots ki ginti rack ke type ka hissa hai.

**Class template `template <class T, int N> class Rack` likho**, slots `0` se `N - 1` tak:
- shuru mein har slot mein `T()` hota hai (numbers ke liye `0`, `string` ke liye khaali string)
- `put(i, x)`: agar `0 ≤ i < N` to `x` ko slot `i` mein rakho aur `true` do; warna kuch mat badlo aur `false` do
- `get(i, out)`: agar `0 ≤ i < N` to `out` mein slot `i` daalo aur `true` do; warna `false` do
- `slots()`: `N` return karo
- `sum()`: saare `N` slots, slot `0` se upar ki taraf jode hue, `T` mein (strings jud jaati hain)
- `best()`: sabse badi value wale slot ka number; kai slots sabse bade ho to **sabse chhota** slot number

Rack ki copy alag rack hai. Class ke aas paas ka program likha hua hai. Uske racks `Rack<int, 7>`, `Rack<long long, 100>` aur `Rack<string, 4>` hain.
