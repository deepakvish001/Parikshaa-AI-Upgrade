Har machine ke message ka sabse naya time dhoondho, jab kuch time seconds mein hain aur kuch milliseconds mein.

Ek crane rental company ke paas do makers ke tracker hain, isliye map par kuch crane "last seen in 1970" dikhate hain. Ek hi machine dono units bhi bhej sakti hai.

**`last_heard(messages)` likho.** Har message ek dict hai jisme `machine` aur `ts` hain, yaani 1970 ki shuruaat se ab tak ka time, UTC mein. `ts` number ho sakta hai, digits ka text jaise `"1767225600"`, ya koi bekaar cheez: `null`, `""`, `"n/a"`, `0`.

Saare asli messages **2015 se 2035** ke hain. Isliye value `v` ka matlab hai

- **seconds**, agar 1970 ke `v` second baad ka time in saalon mein ho (`1420070400 ≤ v < 2082758400`);
- **milliseconds**, agar 1970 ke `v` millisecond baad ka time in saalon mein ho;
- warna kuch nahi: wo message chhod do.

**Aisa dict return karo jisme file ki har machine ho:** uska sabse naya time, text mein jaise `2026-01-01T00:00:00Z`, UTC mein, second ka hissa kaat kar; ya `None`, agar koi time kaam ka nahi.
