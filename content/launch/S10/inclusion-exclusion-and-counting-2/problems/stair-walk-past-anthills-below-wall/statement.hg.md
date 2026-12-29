Grid points `(x, y)` par `(0, 0)` se `(n, m)` tak ki wo walks gino jo diagonal ke upar na jaayein aur har cheentiyon ke teele se bachein.

Har kadam ya to **east** (`x` 1 badhta hai) ya **north** (`y` 1 badhta hai).

Walk diagonal ko chhoo sakti hai par paar nahi kar sakti: **har point par `y ≤ x`.** Diye gaye points par `k` teele hain, aur walk **kisi teele se nahi guzarni chahiye**.

**Alag walks ki ginti lautao,** modulo `1000000007`.

Function `countWalks(n, m, hills)` likho (Python aur C me: `count_walks`).
