Jaancho ki agent ki har tool call theek wahi hai jis par insaan ne yes kaha, aur har yes ek hi baar use ho.

Ek grocer ki kharidar ne 80 bags cheeni par yes kaha. Agent ne usi yes ke saath 800 bags ka order bhej diya: program ne sirf dekha ki **koi** yes hai.

**`gate(cards, calls)` likho.**

- `cards`: ek dict, yes ke number se us tak jo card par tha: `{"tool": ..., "args": {...}}`.
- `calls`: har ek mein `yes` (aisa number, ya `None`), `tool` aur `args` hain.

**Ek list return karo jisme har call ke liye ek dict ho, kram se.** Jo rule pehle baithe wahi faisla karta hai:

1. Number `None` hai ya `cards` mein nahi hai: `{"run": False, "why": "no yes"}`.
2. Pehle wali koi call is yes ke saath chal chuki hai: `{"run": False, "why": "used"}`.
3. Kuch card jaisa nahi hai: `{"run": False, "why": "changed", "fields": [...]}`. Isse yes **kharch nahi** hota.
4. Warna `{"run": True}`, aur yes kharch ho gaya.

`fields` mein, kisi bhi kram mein, har us argument ka naam hai jo card aur call mein alag hai, ya jo sirf ek mein hai. Tool alag ho to list mein `"tool"` bhi hai.

Do values tabhi same hain jab wo same JSON hon, type aur content dono. Number `80` text `"80"` nahi hai, `1` `true` nahi hai, aur `null` missing argument nahi hai. Text mein har letter aur space ginta hai. List mein kram ginta hai; dict ke andar nahi.
