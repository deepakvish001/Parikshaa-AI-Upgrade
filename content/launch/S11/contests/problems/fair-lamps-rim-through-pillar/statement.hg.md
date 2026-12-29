`(x, y)` ke upar latka lamp ek gol disc roshan karta hai jiska centre `(x, y)` hai aur kinara **theek khambe se hokar jaata hai**; khamba `(0, 0)` par hai. Kinare par pada point bhi roshan mana jaata hai.

`n` events hain, 1 se numbered, isi kram me:

- `+ x y`: `(x, y)` ke upar ek naya lamp latkaya gaya.
- `- i`: event `i` par latkaya gaya lamp utaar liya gaya. Isse theek pehle wo latka hua hai.
- `? x y`: point `(x, y)` par stall lagana hai.

**Har `?` event ke liye batao ki us waqt latke kam se kam ek lamp se wo point roshan hai ya nahi.**

Function `lampAnswers(kind, x, y)` likho (Python aur C me: `lamp_answers`). Event `i + 1` ka character `kind[i]` hai. `+` aur `?` ke liye `x[i]` aur `y[i]` point hain. `-` ke liye `x[i]` lamp ka event number hai aur `y[i]` 0 hai. Har `?` event ke liye kram se ek character lautao: roshan ho to `1`, andhera ho to `0`.
