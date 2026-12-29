`1` se `30` din ke hostel passes ke liye private constructor wali class `GatePass` likho. Serial `101` se, phir `102`, waise hi. **Refuse hui request number nahi leti.**

- `static GatePass issue(String name, int days)`: naya pass, ya `days` `1..30` mein na ho to `null`.
- `int serial()`, `String name()`, `int days()`: banne ke baad nahi badalte.
- `boolean handBack()`: pass ko returned mark karke `true`; pehle se returned ho to kuch mat badlo, `false`.
- `static int out()`: issue hue aur abhi na lautaaye passes.

Program `q` commands chalata hai:
- `issue NAME D` naya serial, ya `refused`;
- `back S` `ok`, `already`, ya pass `S` kabhi issue na hua ho to `unknown`;
- `show S` pass ke methods se `SERIAL NAME DAYS`, ya `unknown`;
- `out` `GatePass.out()` print karta hai.
