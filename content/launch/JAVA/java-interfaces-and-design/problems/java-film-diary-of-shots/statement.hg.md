Ek producer film ka har shot likhta hai. Shot ke theek chaar types hain, aur paanchva koi nahi jod sakta.

| record | rupees mein cost |
|---|---|
| `Talk(int pages)` | `375 × pages` |
| `Fight(int people, int minutes)` | `150 × people × minutes + 2000` |
| `Song(int minutes, boolean rain)` | `900 × minutes`, rain ho to `5000` aur |
| `Retake(Shot of)` | `of` ki cost ka aadha, **upar** round |

**Sealed interface `Shot` likho jisme `long cost()` ho, ye chaar records, aur class `Diary`.** `Diary` mein `void add(Shot s)`, `int size()`, `Shot get(int number)` (shots add hone ke order mein 1 se numbered) aur `long total(String kind)` hai: us kind ke shots ki cost ka jod. Kind `talk`, `fight`, `song`, `retake` ya `all` hai. Retake sirf `retake` mein gina jaata hai.

Tumhare types ke aas paas ka program likha hua hai. Wo retake ka retake ya kisi missing shot ka retake kabhi nahi banata. Agar `Shot` sealed interface nahi hai to wo `Shot is not sealed` print karke ruk jaata hai.
