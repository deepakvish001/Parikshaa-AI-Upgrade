Every request at the school office is run by `office.run(code, value)`. It returns a number, or it throws. The desk clerk must reply with a fixed label for each kind of trouble.

**Write the method `static String serve(Office office, int code, int value)`.** Call `office.run(code, value)` once and return:

| What happened | Reply |
|---|---|
| it returned `r` | `done r` |
| `NumberFormatException` | `bad number` |
| any other `IllegalArgumentException` | `bad form` |
| `ArrayIndexOutOfBoundsException` | `no such seat` |
| any other `IndexOutOfBoundsException` | `no such page` |
| `FileNotFoundException` | `file missing` |
| any other `IOException` | `office shut` |
| any other `RuntimeException` | `other fault` |

A row also covers **every subclass** of the class it names. The office throws some subclasses of its own, and they must get the label of their parent. `NumberFormatException` is itself a subclass of `IllegalArgumentException`.
