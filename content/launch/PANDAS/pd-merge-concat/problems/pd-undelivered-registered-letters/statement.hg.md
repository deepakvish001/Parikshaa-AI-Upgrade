Ek head post office apni registered chitthiyan check karta hai. Ek chitthi **do** cheezon se pehchani jaati hai: book karne wale post office ka code aur wahan ka number. Alag offices same numbers use karte hain.

DataFrame `booked` ke columns `office`, `number`, `sender` hain; usme koi (`office`, `number`) pair do baar nahi aata. DataFrame `receipts` ke columns `office`, `number` hain: signed receipt jo wapas aayi. Ek hi receipt ek se zyada baar scan ho sakti hai.

**`unmatched_letters(booked, receipts)` likho** jo do DataFrames return kare:

- `pending`: `booked` ki wo rows jinki koi receipt nahi, columns `office`, `number`, `sender`, `booked` wale order mein;
- `strays`: wo (`office`, `number`) pairs jinki receipt hai par booking kabhi nahi hui, **har pair ek baar**, pehle `office` phir `number` ke order mein.
