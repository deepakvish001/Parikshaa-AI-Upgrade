Sealed interface `Shot` (`long cost()` ke saath), chaar records aur class `Diary` likho. Shot ke theek chaar types hain, paanchva koi na jod sake.

| record | cost rupees mein |
|---|---|
| `Talk(int pages)` | `375 × pages` |
| `Fight(int people, int minutes)` | `150 × people × minutes + 2000` |
| `Song(int minutes, boolean rain)` | `900 × minutes`, rain ho to plus `5000` |
| `Retake(Shot of)` | `of` ki cost ka aadha, **upar** round |

`Diary` mein `void add(Shot s)`, `int size()`, `Shot get(int number)` (add order mein 1 se) aur `long total(String kind)`: us kind ke shots ki cost ka sum. Kind `talk`, `fight`, `song`, `retake` ya `all`; retake sirf `retake` mein ginta hai.

Program kabhi retake ka retake ya gayab shot ka retake nahi banata. `Shot` sealed interface na ho to `Shot is not sealed` print karke ruk jaata hai.
