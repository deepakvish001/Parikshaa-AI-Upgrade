Call register ke har hisse ke liye jodo ki har ghar kitni der tak call karta raha.

- Register ki entry `i` me call karne wale ghar ka number hai. Ek ghar kai baar call kar sakta hai.
- Audit entries `l` se `r` dekhta hai. Wahan ghar ka **span** hai: us hisse me uski aakhri call ki position minus pehli call ki position. Ek call wale ghar ka span `0`.

**Har audit ke liye us hisse ke saare gharon ke spans ka sum batao.**

Function `waitingSpan(n, log, asks)` likho (Python aur C me: `waiting_span`) jo jawab audits ke kram me lautaye.
