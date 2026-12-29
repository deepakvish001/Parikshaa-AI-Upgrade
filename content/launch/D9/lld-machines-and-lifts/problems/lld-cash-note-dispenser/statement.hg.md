**`CashMachine` class likho**, jo tay karti hai ki kaun se notes dene hain, ek feeder chalati hai jo jam ho sakta hai, aur har haal mein apna hisaab sahi rakhti hai.

`Feeder` interface diya hua hai; wo hardware hai:

- `push(value, count)` tray mein `value` rupaye ke `count` notes daalta hai. Jam ho jaaye to false return karta hai.
- `present()` customer ke liye tray kholta hai.
- `pullBack()` tray ka sab kuch wapas machine mein le aata hai.

`CashMachine(feeder, room, perSlip, perDay)` bina notes ke shuru hoti hai.

- `load(value, count)` ek value ke notes daalta hai. Machine mein har value ke zyada se zyada `room` notes aate hain; jo nahi aate wo bahar rehte hain. Kitne andar gaye, ye return hota hai.
- `withdraw(card, amount)` pehla shabd return karta hai jo fit ho:
  1. `over-slip`: `amount` `perSlip` se zyada hai.
  2. `over-day`: is amount ke saath card ko aaj `perDay` se zyada mil jaayega.
  3. `no-notes`: istemal ho sakne wale notes se theek `amount` nahi banta.
  4. `jam`: kisi `push` ne false return kiya.
  5. `paid`.
- `notesLeft(value)`: machine mein is value ke notes, jo value kabhi load nahi hui uske `0`.
- `total()`: machine mein kitne rupaye hain.
- `leftToday(card)`: ye card aaj aur kitna le sakta hai.
- `newDay()`: har card ke paas phir poora `perDay` hai.

**Kaun se notes:** sabse badi value ke jitne ho sakein utne, bas baaki theek theek diya ja sake; phir agli value ke liye yahi, aur aage bhi. Ek 500 aur teen 200 hon to 600 teen 200 se diya jaata hai.

**Feeder:** pehle teen shabdon par use chhua bhi nahi jaata. Warna har istemal hui value ke liye `push` ek baar call hota hai, sabse badi pehle, count `0` ke saath kabhi nahi. Sab true dein to `present()` ek baar call hota hai. Koi false de to aage kuch push nahi hota aur `pullBack()` ek baar call hota hai.

`jam` ke baad koi note bahar nahi gaya aur card par kuch nahi ginta. Jo value jam hui wo blocked hai: `withdraw` uske notes tab tak istemal nahi karta jab tak us value ka agla `load` na ho, chahe count `0` ho. Blocked notes `notesLeft` aur `total` mein phir bhi ginte hain.

Python mein: `pull_back`, `notes_left`, `left_today`, `new_day`.
