Score `runs/wickets` dikhta hai, `0/0` se shuru. `q` buttons process karo:

- `run x`: `x` runs wali nayi ball (0 se 6; `run 0` bhi ball hai);
- `out`: wicket wali nayi ball;
- `undo`: sabse nayi gini hui ball wapas lo, ho to;
- `redo`: sabse haal me wapas li ball phir gino, ho to.

**Nayi ball (`run` ya `out`) aate hi wapas li gayi saari balls bhula di jaati hain.** Undo aur redo lagaatar kai baar dab sakte hain. Innings 10 wickets par nahi rukti.

**Har button ke baad score `runs/wickets` me print karo.**

`newAction(a)`, `undo()` aur `redo()` likho (Python aur C me: `new_action`, `undo`, `redo`). Ball ko number `a` rakho: runs ke liye `0` se `6`, wicket ke liye `7`. Har function O(1) ka ho.
