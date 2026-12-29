A food delivery in Surat lets a small share of its customers use version 2 of the complaint sorter. Version 2 also writes the first reply, so its customers hear another voice. On Tuesday Jignesh from the desk calls you: "Mrs Irani wrote twice about one dinner and got two different voices. When we went from 10 to 20 percent, some people who already had version 2 were back on the old one. And Paresh from our own team, who should always see version 2, sees the old one on his phone."

This is what had been agreed. **Mend `which_sorter(message, plan)`** so that it keeps to it. A message is `{"id": "M-809", "customer": "C-1358", "share": 1000}`; `share` is the share in force at that moment, in **hundredths of a percent**: 1000 is 10 percent, 10000 is everybody. `plan` holds `release` (a text), `always_new` and `always_old` (customer IDs). Return `"new"` or `"old"`:

1. The app, the phone desk and the hand-written lists spell an ID differently: `C-1358`, `c-1358`, ` C-1358 `. All are the same customer. Compare and use the ID without outer spaces and in **capital letters**.
2. A message without a customer (`null`) goes to `"old"`.
3. A customer in `always_old` gets `"old"`, even if `always_new` holds the ID too. Else a customer in `always_new` gets `"new"`.
4. Everyone else has a fixed number from 0 to 9999: the SHA-256 of the text `release:ID` (for example `sorter-2:C-1358`), its first 8 hex digits read as a whole number, modulo 10000. The answer is `"new"` when that number is **less than** `share`.

The program that you get runs, but does not keep to all of this.
