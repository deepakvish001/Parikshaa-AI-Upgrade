A railway station keeps a log of tickets. Every record is exactly **12 bytes**, written as 24 hex digits (`0-9`, `a-f`), in this order:

| bytes | content |
|---|---|
| 0 | `cls`, one character |
| 1 to 4 | `pnr`, unsigned 32 bit, biggest byte first |
| 5 to 6 | `seat`, unsigned 16 bit, biggest byte first |
| 7 | `quota`, one character |
| 8 to 11 | `fare`, signed 32 bit in two's complement, biggest byte first |

The whole log is one long line without spaces.

**Write the struct `Ticket` and two functions.** `Ticket` has the members `char cls`, `uint32_t pnr`, `uint16_t seat`, `char quota` and `int32_t fare`. Declare them in an order that leaves **no padding between them and none at the end**; the program compares `sizeof(Ticket)` with the sum of the member sizes. `int decodeLog(const char *hex, Ticket *out)` fills `out` with all records and returns their number. `void encodeRecord(const Ticket *t, char out[25])` writes the 24 hex digits and the ending `\0`.

The rest of the program is written for you.
