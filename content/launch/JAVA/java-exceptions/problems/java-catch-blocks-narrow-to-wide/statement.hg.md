`static String serve(Office office, int code, int value)` likho: `office.run(code, value)` ek baar call karo (number lautata hai ya throw karta hai) aur jo hua uska label do.

| Kya hua | Jawab |
|---|---|
| `r` lautaya | `done r` |
| `NumberFormatException` | `bad number` |
| baaki koi `IllegalArgumentException` | `bad form` |
| `ArrayIndexOutOfBoundsException` | `no such seat` |
| baaki koi `IndexOutOfBoundsException` | `no such page` |
| `FileNotFoundException` | `file missing` |
| baaki koi `IOException` | `office shut` |
| baaki koi `RuntimeException` | `other fault` |

Har row apni class ke **har subclass** ko bhi cover karti hai; office apne kuch subclasses throw karta hai, unhe parent ka label milta hai. `NumberFormatException` khud `IllegalArgumentException` ka subclass hai.
