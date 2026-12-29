Ek crane rental company ki machines par do makers ke tracker lage hain. Map par kuch crane "last seen in 1970" dikhate hain aur kuch "last seen in the year 58000". Column `ts` mein 1970 ki shuruaat se ab tak ka time hai, UTC mein. Purane tracker use **seconds** mein bhejte hain, naye **milliseconds** mein, aur file ke beech mein kisi machine ka tracker badla bhi ho sakta hai.

Ek baat pakki hai: saare asli messages **2015 se 2035** ke saalon mein bheje gaye. Isliye value `v` ka matlab hai

- seconds, agar 1970 ke `v` second baad ka time in saalon mein ho (`1420070400 ≤ v < 2082758400`);
- milliseconds, agar 1970 ke `v` millisecond baad ka time in saalon mein ho;
- baaki har haal mein kuch nahi: wo message chhod do.

`ts` number ho sakta hai, digits ka text jaise `"1767225600"`, ya koi bekaar cheez: `null`, `""`, `"n/a"`, `0`.

**`last_heard(messages)` likho.** Har message ek dict hai jisme `machine` aur `ts` hain. Aisa dict return karo jisme file ki **har** machine ho: uska sabse naya time, text mein jaise `2026-01-01T00:00:00Z`, UTC mein, second ka hissa kaat kar; ya `None`, agar uske kisi message ka time kaam ka nahi.
