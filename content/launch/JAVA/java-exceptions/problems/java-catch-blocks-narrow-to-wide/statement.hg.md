School office ki har request `office.run(code, value)` chalata hai. Wo ya to number return karta hai ya throw karta hai. Desk clerk ko har tarah ki dikkat ke liye ek tay label bolna hai.

**Method `static String serve(Office office, int code, int value)` likho.** `office.run(code, value)` ko ek baar call karo aur return karo:

| Kya hua | Reply |
|---|---|
| usne `r` return kiya | `done r` |
| `NumberFormatException` | `bad number` |
| koi aur `IllegalArgumentException` | `bad form` |
| `ArrayIndexOutOfBoundsException` | `no such seat` |
| koi aur `IndexOutOfBoundsException` | `no such page` |
| `FileNotFoundException` | `file missing` |
| koi aur `IOException` | `office shut` |
| koi aur `RuntimeException` | `other fault` |

Har row mein likhi class ki **har subclass** bhi usi row mein aati hai. Office apni kuch subclasses bhi throw karta hai, aur unhe parent wala label milna chahiye. `NumberFormatException` khud `IllegalArgumentException` ki subclass hai.
