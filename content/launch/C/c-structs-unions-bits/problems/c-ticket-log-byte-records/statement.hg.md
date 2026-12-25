Railway station tickets ka log rakhta hai. Har record theek **12 bytes** ka hai, 24 hex digits (`0-9`, `a-f`) mein, is order mein:

| bytes | kya hai |
|---|---|
| 0 | `cls`, ek character |
| 1 se 4 | `pnr`, unsigned 32 bit, sabse bada byte pehle |
| 5 se 6 | `seat`, unsigned 16 bit, sabse bada byte pehle |
| 7 | `quota`, ek character |
| 8 se 11 | `fare`, signed 32 bit two's complement mein, sabse bada byte pehle |

Poora log bina space ki ek lambi line hai.

**Struct `Ticket` aur do functions likho.** `Ticket` mein members `char cls`, `uint32_t pnr`, `uint16_t seat`, `char quota` aur `int32_t fare` hain. Unhe aise order mein declare karo ki **beech mein aur ant mein koi padding na rahe**; program `sizeof(Ticket)` ko members ke sizes ke jod se compare karta hai. `int decodeLog(const char *hex, Ticket *out)` saare records `out` mein bharta hai aur unki ginti return karta hai. `void encodeRecord(const Ticket *t, char out[25])` 24 hex digits aur ant ka `\0` likhta hai.

Baaki program likha hua hai.
