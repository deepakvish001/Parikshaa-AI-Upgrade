**Struct `Ticket` aur do functions likho** jo ticket log decode aur encode karein. Har record **12 bytes**, yaani 24 hex digits (`0-9`, `a-f`), is order mein:

| bytes | kya hai |
|---|---|
| 0 | `cls`, ek character |
| 1 se 4 | `pnr`, unsigned 32 bit, bada byte pehle |
| 5 se 6 | `seat`, unsigned 16 bit, bada byte pehle |
| 7 | `quota`, ek character |
| 8 se 11 | `fare`, signed 32 bit two's complement, bada byte pehle |

Poora log bina space ki ek line hai.

`Ticket` mein `char cls`, `uint32_t pnr`, `uint16_t seat`, `char quota` aur `int32_t fare` hain. Aise order mein declare karo ki **beech aur ant mein koi padding na rahe**; program `sizeof(Ticket)` ko members ke sizes ke jod se compare karta hai. `int decodeLog(const char *hex, Ticket *out)` saare records `out` mein bharta aur ginti return karta hai. `void encodeRecord(const Ticket *t, char out[25])` 24 hex digits aur `\0` likhta hai.

Baaki program likha hua hai.
