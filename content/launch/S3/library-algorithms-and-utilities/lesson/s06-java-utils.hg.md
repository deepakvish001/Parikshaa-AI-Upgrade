`Arrays` arrays par kaam karta hai, `int[]` bhi. `Collections` objects ki `List` par kaam karta hai.

| Java | C++ | Cost |
|---|---|---|
| `Arrays.sort(a)` | `sort` | O(n log n) |
| `Arrays.fill(a, x)` | `fill` | O(n) |
| `Arrays.binarySearch(a, x)` | `lower_bound` | O(log n) |
| `Arrays.setAll(a, i -> i)` | `iota` | O(n) |
| `Collections.max(list)`, `min` | `*max_element`, `*min_element` | O(n) |
| `Collections.frequency(list, x)` | `count` | O(n) |
| `Collections.reverse(list)` | `reverse` | O(n) |
| `Collections.swap(list, i, j)` | `swap(v[i], v[j])` | O(1) |
| `Collections.sort(list)` | `stable_sort` | O(n log n) |

Kaam ki baatein:

- `int[]` par `Arrays.sort` quicksort hai, stable nahi. `Integer[]` ya `List` par ye stable merge sort hai.
- Khaali list par `Collections.max` aur `min` `NoSuchElementException` phenkte hain. C++ `max_element` `end` lautata hai, aur `*end` undefined behaviour hai.
- `Collections.frequency` `equals` se compare karta hai, to boxed values chalti hain. 2 `Integer` objects par `==` references compare karta hai aur 127 se upar ki zyadatar values par fail hota hai.
- `int[]` ke liye `Arrays.reverse` ya `Arrays.max` nahi hai. Loop likho, ya `Arrays.stream(a).max().getAsInt()` use karo.

**Utilities ki ek sair.** Dono programs table ki calls 5 values par chalate hain aur same lines print karte hain.
