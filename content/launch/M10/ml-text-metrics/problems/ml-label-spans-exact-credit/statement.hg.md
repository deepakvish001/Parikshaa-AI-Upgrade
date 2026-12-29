Ek tool addresses ke hisson (house, street, city) ko tag karta hai; use score do. Mark tabhi milta hai jab wo hissa **exactly** dhoondhe.

Har shabd ko ek tag milta hai: `B-X` `X` type ka hissa shuru karta hai, `I-X` use aage badhata hai, aur `O` kisi hisse ka nahi. Clerk ne unhi shabdon ke **sahi** tags likhe hain.

Pehle tags ki row ko **spans** `(type, first, last)` me badlo, pehle aur aakhri shabd ki jagah ke saath:

- `B-X` hamesha `X` type ka naya span kholta hai.
- `I-X` span lamba karta hai agar theek pichhla shabd `X` type ke span me hai. Warna (pehla shabd, `O` ke baad, doosre type ke baad) wo `X` type ka naya span kholta hai.

Tool ka span **sahi** hai jab **usi address** ke sahi tags me same type, same pehla shabd aur same aakhri shabd wala span ho. Spans ke ek group ke liye $c$ sahi wale, $m$ tool ke dhoondhe aur $g$ asli spans ki ginti ho, to

$$P = \frac{c}{m}, \quad R = \frac{c}{g}, \quad F = \frac{2c}{m + g}$$

Jis fraction me neeche 0 ho, wo 0 hai. Case ke saare addresses par chahiye:

- **har type** ka apna $F$; jis type ka na asli span hai na mila hua, wo **absent** hai aur uski value `-1`;
- **micro**: saare types ke spans ek group me rakhkar $P$, $R$ aur $F$;
- **macro**: absent na hone wale types ke $F$ values ka saada mean.

Saare types absent hon to tool ka chup rehna sahi tha: teeno micro numbers aur macro sab 1 hain.

**`span_report(true_tags, found_tags, types)` likho.** Pehle do addresses ki lists hain, har ek tags ki list, aur `types` type names deta hai. Ek list return karo: `types` ke order me har type ka $F$, phir micro $P$, $R$, $F$, phir macro.
