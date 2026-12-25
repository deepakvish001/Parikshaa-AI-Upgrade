A post office prints one `unsigned` number (32 bits) on each parcel. Counting bit 0 as the lowest:

| bits | field |
|---|---|
| 0 to 2 | `type` |
| 3 | `express` |
| 4 | `insured` |
| 5 to 24 | `grams` |
| 25 to 31 | `zone` |

The program also has `Slip`, a struct with bit fields `type:3`, `express:1`, `insured:1`, `grams:20`, `zone:7`. The order of bit fields in memory is the compiler's choice, so the code must be built with **shifts and masks**.

**Write three functions.**

- `unsigned pack(Slip s)` builds the code.
- `Slip unpack(unsigned code)` splits it back.
- `unsigned apply(unsigned code, char op, unsigned v)` returns the new code: `T v` sets `type`, `Z v` sets `zone`, `I v` sets `insured`, `G v` adds `v` to `grams`, `E v` flips `express` (`v` is not used). A value too large for its field keeps only the lowest bits of the field, and adding to `grams` wraps around inside its 20 bits. No command touches another field.
