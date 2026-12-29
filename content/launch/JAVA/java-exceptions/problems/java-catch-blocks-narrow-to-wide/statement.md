Write `static String serve(Office office, int code, int value)`: call `office.run(code, value)` once (it returns a number or throws) and return a label for what happened.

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

A row also covers **every subclass** of its class; the office throws some subclasses of its own, which get their parent's label. `NumberFormatException` is itself a subclass of `IllegalArgumentException`.
