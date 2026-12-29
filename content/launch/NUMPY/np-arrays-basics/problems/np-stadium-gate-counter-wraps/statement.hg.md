**`gate_totals(morning, evening)` likho.** Dono dtype `int16` ke 1-D arrays hain, same length ke. Ek tuple `(shown, real, bad)` return karo:

- `shown`: `int16` array, yaani `int16` me do counts jodne par jo aata hai;
- `real`: `int32` array jisme har gate ka asli sum hai;
- `bad`: un gates ki ginti jahan `shown` aur `real` alag hain, integer me.

`int16` me sirf `-32768` se `32767` tak aata hai. `32767` se aage ka sum **ghoom jaata** hai: `32767 + 1` dikhta hai `-32768`.

Inputs ko mat badlo. Function ke aas paas ka program cases padhta hai aur results print karta hai.
