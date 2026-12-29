Write `std::string umpireCall(int code, int value)`: call `bowl(code, value)` (already written; it returns normally or throws something) and return a string that says what came out.

| what comes out of `bowl` | returned string |
|---|---|
| nothing | `runs V` |
| `std::out_of_range` | `review: ` and the message |
| `std::invalid_argument` | `no ball: ` and the message |
| any other `std::logic_error` | `rule: ` and the message |
| `std::overflow_error` | `scoreboard: ` and the message |
| any other `std::runtime_error` | `rain: ` and the message |
| any other `std::exception` | `other: ` and the message |
| an `int` | `signal N`, where `N` is that int |
| anything else | `unknown` |

`V` is `value`. The message is what `what()` returns. **No exception may leave `umpireCall`.**
