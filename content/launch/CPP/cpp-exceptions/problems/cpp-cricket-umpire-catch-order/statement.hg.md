`std::string umpireCall(int code, int value)` likho: `bowl(code, value)` call karo (likha hua hai; wo ya to normally return karta hai ya kuch throw karta hai) aur wo string return karo jo batati hai ki kya nikla.

| `bowl` se kya nikla | return string |
|---|---|
| kuch nahi | `runs V` |
| `std::out_of_range` | `review: ` aur message |
| `std::invalid_argument` | `no ball: ` aur message |
| baaki koi `std::logic_error` | `rule: ` aur message |
| `std::overflow_error` | `scoreboard: ` aur message |
| baaki koi `std::runtime_error` | `rain: ` aur message |
| baaki koi `std::exception` | `other: ` aur message |
| ek `int` | `signal N`, jahan `N` wahi int hai |
| kuch bhi aur | `unknown` |

`V` matlab `value`. Message wahi hai jo `what()` deta hai. **Koi exception `umpireCall` se bahar nahi jaani chahiye.**
