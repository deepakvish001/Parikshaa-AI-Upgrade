Wo booked letters dhoondho jinki receipt nahi, aur wo receipts jinki booking nahi. Letter **do** cheezon se pehchana jaata hai: post office ka code aur wahan ka number. Alag offices same numbers use karte hain.

- `booked` ek DataFrame hai jiske columns `office`, `number`, `sender` hain; usme koi (`office`, `number`) pair do baar nahi aata.
- `receipts` ek DataFrame hai jiske columns `office`, `number` hain. Ek hi receipt ek se zyada baar aa sakti hai.

**`unmatched_letters(booked, receipts)` likho** jo **do DataFrames return kare**:

- `pending`: `booked` ki wo rows jinki koi receipt nahi, columns `office`, `number`, `sender`, `booked` wale order me;
- `strays`: wo (`office`, `number`) pairs jinki receipt hai par booking kabhi nahi hui, **har pair ek baar**, pehle `office` phir `number` ke order me.
