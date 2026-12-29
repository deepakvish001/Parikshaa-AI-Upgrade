Build a tape that answers a program's calls with recorded answers, in place of the real API.

A mineral company rewrites the program that books its wagons. The railway has no test system, and every test call would cost real money. So the team recorded one day of the old program's calls with the railway's answers.

**Write the class `Tape`.**

`Tape(entries, ignore)`: `entries` is the recording in time order. Each entry has a `request` and an `answer`. A request has `method`, `path`, `query` (a dict) and `body` (any JSON value or `null`).

**`send(request)` returns the recorded answer for the same request.** Two requests are the same when all four parts are equal:

- the order of the keys in a dict does not matter, the order in a list does;
- `1`, `"1"` and `true` are three different values, and a key with `null` is not the same as no key;
- every key named in the list `ignore` (such as `sent_at` or `trace`) is left out before comparing, **at any depth** of `query` and `body`.

If the same request is on the tape several times, the first call gets the first answer, the second call the second, and so on. When all are used up, `GET` gets the last one again, however often it asks. For every other method the call is then not on the tape.

For a request that is not on the tape, return `{"status": 0, "why": "not on the tape"}`.

**`unused()` returns the positions** (from 0) of all entries that were never played, smallest first.

The program may change an answer that it was given, also deep inside. The next answer must still be as recorded.
