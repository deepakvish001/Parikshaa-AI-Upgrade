Sound engineer ke paas ek cue board hai. Wo rows ki list se banta hai: row mein ya to crew member ka naam hai, ya `-`, yaani khali slot jiska button nahi banta.

**Function `makeButtons(rows)` likho.** Ye ek array return karta hai jismein har naam ka ek function hai, list ke order mein. Button ko (bina arguments) call karna ek press hai, aur wo string `num name own total` return karta hai:

- `num`: is board par button ka number, 1 se ginti, khali slots nahi gine jaate;
- `name`: uski row ka naam;
- `own`: **ye button** kitni baar dabaya gaya, is press ko milakar;
- `total`: **is board** par kitne presses hue, is press ko milakar.

Program do boards banata hai, phir dono ke buttons mile jule order mein dabata hai. Jo button number hai hi nahi uske liye wo khud `NO` print karta hai, aur wo press nahi gina jaata.
