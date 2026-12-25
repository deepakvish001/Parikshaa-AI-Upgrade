Ek factory ka alarm lamp `n` parts ke tree ki tarah wired hai, number `1` se `n`. Part `1` lamp ko feed karta hai. Baaki har part `i`, part `up[i]` ko feed karta hai, jahan `up[i] < i`.

Jis part me kuch feed nahi hota wo ek **switch** hai: wo `1` (on) ya `0` (off) deta hai. Baaki har part ek box hai, do me se ek tarah ka:

- `A` box tabhi `1` deta hai jab use feed karne wale **saare** parts `1` dein;
- `O` box `1` deta hai agar unme se **kam se kam ek** `1` de.

Lamp wahi dikhata hai jo part `1` deta hai. Tum sirf switches flip kar sakte ho.

**Batao lamp abhi kya dikhata hai, aur doosri value dikhane ke liye kam se kam kitne switches flip karne padenge.**

Function `fewestSwitches(n, up, kind)` likho (Python aur C me: `fewest_switches`). `kind` ek string hai; character `i` (1 se ginte hue) part `i` ke liye `A`, `O`, `0` ya `1` hai, jahan `0` aur `1` ka matlab off ya on switch.
