Problem statements bade numbers chhote roop me likhte hain. Inhe ek nazar me padhna seekho:

| Likha | Matlab | int me aayega? |
|---|---|---|
| `10^5` | 100000 | haan |
| `10^9` | 1000000000 | haan |
| `2·10^9` | 2000000000 | haan, bas (seema 2147483647 hai) |
| `1e9` | 10^9, computer ke tareeke se likha | haan |
| `2^31 − 1` | 2147483647, sabse bada int | haan, bilkul |
| `3·10^9` | 3000000000 | **nahi**: long long / long use karo |
| `10^18` | 1 ke baad 18 zero | **nahi**: long long / long use karo |

**Wo niyam jo hamesha kaam aayega:** sirf input nahi, jawab ki sabse badi value dekho. Agar `a` aur `b` har ek 10^5 tak hain, to `a * b` 10^10 tak ja sakta hai, jise `long long` / `long` chahiye, chahe har input `int` me aata ho.

Java me code me likha poora number `int` hota hai jab tak `L` na jodo: `10000000000L`. `L` ke bina Java compile karne se mana karti hai, kyunki wo `int` me nahi aata. Udaharan 4 ek aisa number dikhata hai jise `long` chahiye.
