Ek jewellery fair me beech ke khambe ke aas paas lamp latke hain. Khamba point `(0, 0)` par hai. Point `(x, y)` ke upar latka lamp zameen par ek gol disc roshan karta hai. Disc ka centre `(x, y)` hai, aur disc ka kinara **theek khambe se hokar jaata hai**. Yaani khambe se door wale lamp badi disc roshan karte hain. Kinare par pada point bhi roshan mana jaata hai.

Fair ki shaam me `n` events hote hain, 1 se numbered, isi kram me:

- `+ x y`: `(x, y)` ke upar ek naya lamp latkaya gaya.
- `- i`: event `i` par latkaya gaya lamp utaar liya gaya. Isse theek pehle wo latka hua hai.
- `? x y`: ek jeweller point `(x, y)` par stall lagana chahta hai.

**Har `?` event ke liye batao ki us waqt latke kam se kam ek lamp se wo point roshan hai ya nahi.**

Function `lampAnswers(kind, x, y)` likho (Python aur C me: `lamp_answers`). Event `i + 1` ka character `kind[i]` hai. `+` aur `?` ke liye `x[i]` aur `y[i]` point hain. `-` ke liye `x[i]` lamp ka event number hai aur `y[i]` 0 hai. Har `?` event ke liye kram se ek character lautao: roshan ho to `1`, andhera ho to `0`.
