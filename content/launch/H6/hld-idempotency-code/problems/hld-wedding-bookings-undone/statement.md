**Write a class `Runner` that books all steps of a wedding (hall, cook, band and so on), or gives back what it has booked, and finishes the job from its log after any crash.**

The program makes `Runner(log, call)` each time the server starts, and then calls `resume()`. For a new wedding it calls `start(wedding, steps)`; `steps` is a list of names. Neither has to return anything.

`call(wedding, step, op)` asks another company. `op` is `"do"` or `"undo"`. It returns:

- `"busy"`: nothing was done. Ask again, at once if you like, as often as needed; `busy` does not last for ever.
- `"no"`: only for `do`. The step is refused, nothing was done, and every later `do` of this step gets `"no"` too.
- `"ok"`: it is so now. `do` of a booked step and `undo` of a step that is not booked also get `"ok"` and change nothing. But `do` after an `undo` books the step again.

**What must happen in a wedding:** `do` the steps in the order of the list, each after the one before is `ok`. If a step says `no`, `undo` the booked steps, the last booked first, and end. Nothing else may be booked or given back. A crash is no reason to give back: `resume()` goes on with the wedding.

**The log survives every crash; objects do not.** `log.append(record)` saves one record whole; a record is a list of texts and lists of texts. `log.records()` returns all of them, oldest first. Only the log can tell `resume()` which weddings are not finished and what their steps are.

**Crashes:** every `append` and every `call` is one action. A crash comes right after an action: the action has happened, but its answer is lost and nothing more runs. Do not catch it. `resume()` can crash too.

**In Java, C++ and JavaScript.**

- Java and C++: a record of the log is one flat list of strings, `List<String>` (`vector<string>`), with no list inside it. It may be of any length.
- Java: the constructor is `Runner(Log log, Companies companies)`, and you call a company with `companies.call(wedding, step, op)`.
- C++: keep `Log& log` as a reference, as the constructor gets it. A copy would be another object.
