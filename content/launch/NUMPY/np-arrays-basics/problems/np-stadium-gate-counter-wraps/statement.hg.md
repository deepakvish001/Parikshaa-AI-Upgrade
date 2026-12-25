Ek cricket stadium mein `n` gates hain. Har gate lunch se pehle aur lunch ke baad logon ko chhoti machines mein ginta hai jo number ko `int16` mein rakhti hain, jismein sirf `-32768` se `32767` tak aata hai. Jab sum `32767` se aage jaata hai, wo **ghoom kar** neeche se wapas aata hai: `32767 + 1` dikhta hai `-32768`.

**`gate_totals(morning, evening)` likho.** Dono dtype `int16` ke 1-D arrays hain, same length ke. Ek tuple `(shown, real, bad)` return karo:

- `shown`: `int16` array, yaani har gate ke do counts jodne par machine jo dikhati hai;
- `real`: `int32` array jismein har gate ka asli sum hai;
- `bad`: un gates ki ginti jahan `shown` aur `real` alag hain, integer mein.

Inputs ko mat badlo. Function ke aas paas ka program cases padhta hai aur results print karta hai.
