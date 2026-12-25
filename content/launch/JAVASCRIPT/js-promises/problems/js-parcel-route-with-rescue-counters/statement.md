At a post office a parcel passes a list of counters, one after another. The parcel is either **fine** (it carries a number, its value) or **in trouble** (it carries a number, the trouble code). It starts as a promise `start`: fulfilled means fine, rejected means trouble.

**Write `runRoute(start, steps)`.** `steps` is an array of three sorts of counter:

- `{ kind: "work", ok }` serves only a fine parcel: it calls `ok(value)`.
- `{ kind: "rescue", fail }` serves only a parcel in trouble: it calls `fail(code)`.
- `{ kind: "both", ok, fail }` calls `ok(value)` or `fail(code)`, never both for one visit.

A counter that does not serve the parcel passes it on unchanged. What the called function **returns** is the new value of a fine parcel. If it **throws**, the parcel is in trouble with what it threw. If it returns a promise, wait for it and take its outcome. A rescue can therefore make a parcel fine again.

Return a promise for the outcome after the last counter. A code can be `0`, and it is still trouble. The program around your function prints the outcome and which counters called a function.
