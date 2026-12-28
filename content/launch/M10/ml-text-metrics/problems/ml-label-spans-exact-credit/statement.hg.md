Post office ka ek tool lifaafe padhkar address ke hisse mark karta hai: house, street, city. Har word ko ek tag milta hai. `B-X` type `X` ka hissa shuru karta hai, `I-X` use aage badhata hai, aur `O` kisi hisse mein nahi hai. Ek clerk ne unhi words ke **sahi** tags likhe hain. Tool ko mark tabhi milta hai jab wo hissa **bilkul theek** dhoonde.

Pehle tags ki row ko **spans** `(type, first, last)` mein badlo, yaani pehle aur aakhri word ki jagah ke saath:

- `B-X` hamesha type `X` ka naya span kholta hai.
- `I-X` span ko lamba karta hai agar theek pehle wala word type `X` ke span mein ho. Warna (pehla word, `O` ke baad, doosre type ke baad) wo type `X` ka naya span kholta hai.

Tool ka span **sahi** hai jab **usi address** ke sahi tags mein wahi type, wahi pehla word aur wahi aakhri word wala span ho. Spans ke ek group ke liye maan lo $c$ sahi spans ki ginti hai, $m$ tool ke dhoonde hue spans ki aur $g$ asli spans ki:

$$P = \frac{c}{m}, \quad R = \frac{c}{g}, \quad F = \frac{2c}{m + g}$$

Jis fraction ke neeche 0 ho, wo 0 hai. Case ke saare addresses par hamein chahiye:

- **har type** ka apna $F$; jis type ka na koi asli span ho na koi dhoonda hua, wo **absent** hai, aur uski value `-1` hai;
- **micro**: saare types ke spans ek hi group mein rakhkar $P$, $R$ aur $F$;
- **macro**: jo types absent nahi hain, unke $F$ values ka seedha mean.

Agar saare types absent hon, to tool ka chup rehna sahi tha: micro ke teeno numbers aur macro sab 1 hain.

**`span_report(true_tags, found_tags, types)` likho.** Pehle do addresses ki lists hain, har address tags ki list hai, aur `types` mein type ke naam hain. Ek list return karo: `types` ke kram mein har type ka $F$, phir micro $P$, $R$, $F$, phir macro.
