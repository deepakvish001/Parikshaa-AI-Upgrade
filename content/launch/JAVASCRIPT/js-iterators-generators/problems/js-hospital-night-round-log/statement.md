A hospital ward has `n` beds. A nurse walks a night round over them, and the ward keeps a log.

**Write the generator function `nightRound(beds, log)`.** `beds` is an array of bed names and `log(text)` writes one line of the log.

- When the round starts, it logs `start`. Then it visits the beds in order, and at each bed it pauses with `yield bed`.
- When the round is resumed by `next()`, the bed counts as **checked** and the nurse goes on.
- An alarm arrives as `throw(error)` while the nurse is at a bed. It logs `alarm B M` (`B` the bed, `M` the error's message). The bed does **not** count as checked. If the message is `fire`, the same error leaves the generator. Otherwise the nurse goes on to the next bed.
- Whenever the nurse leaves a bed, for any reason, it logs `leave B`.
- When a started round ends, for any reason, it logs `end C`, where `C` is the number of checked beds. After the last bed the generator returns `C`.

The program calls `next`, `return` and `throw` on your generator and prints what comes back.
