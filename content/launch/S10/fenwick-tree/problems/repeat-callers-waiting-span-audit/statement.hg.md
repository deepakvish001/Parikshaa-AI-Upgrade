Bijli board ka complaint desk har phone call ek register me likhta hai. Register ki entry `i` me us ghar ka number hai jisne call kiya. Ek ghar kai baar call kar sakta hai.

Ek officer register ke ek hisse ka audit karta hai, entry `l` se entry `r` tak. Is hisse me jo bhi ghar aata hai, uska **span** hai: (hisse me uske aakhri call ki position) minus (hisse me uske pehle call ki position). Jis ghar ka hisse me ek hi call hai, uska span `0` hai.

**Har audit ke liye, hisse ke saare gharon ke span ka sum nikalo.**

Function `waitingSpan(n, log, asks)` likho (Python aur C me: `waiting_span`) jo audits ke kram me jawab lautaye.
