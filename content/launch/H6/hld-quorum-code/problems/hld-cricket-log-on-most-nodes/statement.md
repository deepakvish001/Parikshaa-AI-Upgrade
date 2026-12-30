**Write 2 methods, `Follower.append` and `Leader.reply`, which make the cricket logs of `n` servers equal to the leader's.**

The starter's constructors set every attribute named here. A log is a list of entries `(term, ball)`; places count from 1, so place 1 is `log[0]`. Each leader has a term, a number of its own. Logs may differ at the end, but if 2 logs have the same term at a place, they are equal up to there.

The program sends follower `f` entries from place `next[f]` on, with the leader's term `t`, its `commit`, the place `prev` just before them, and `prev_term`, the term there.

**`append(t, prev, prev_term, entries, commit)`** at a follower returns `(term, ok, match)`:

1. If `t` is smaller than its `term`, return `(term, False, 0)`. Otherwise `term` becomes `t`.
2. If `prev` is above 0 and its `log` has no entry at `prev`, or one whose term is not `prev_term`, return `(term, False, 0)`.
3. `entries` belong right after `prev`. At the first place where the log's term differs, cut the log from there on, that entry too. Add what is missing, remove nothing else.
4. `match` is `prev + len(entries)`. Raise its own `commit` to the smaller of the message's `commit` and `match`; never lower it. `ok` is `True`.

**`reply(f, t, ok, match)`** at the leader gets that answer of `f`:

1. If `t` is larger than `term`, set `over` to `True`, change nothing else and stop.
2. If not `ok`, lower `next[f]` by 1, never below `match[f] + 1`, and stop.
3. Raise `match[f]` to `match`, never lower it. Set `next[f]` to `match[f] + 1`.
4. Raise `commit` to the largest place that more than half of the `n` servers have **and** whose entry has the leader's own term. The leader has all, a follower those up to `match[f]`.

Messages may come late, twice or never.

**In Java, C++ and JavaScript.**

- `prev_term` is `prevTerm`. `next` and `match` are arrays with `n` places, and the index is the follower's number; place 0 is not used.
- Java: an entry is an `Entry` with `term()` and `ball()`. `append` returns `new Answer(term, ok, match)`. The parameters `commit` and `match` hide the attributes of the same name, so write `this.commit` and `this.match` for the attributes.
- C++: an entry is an `Entry` with `term` and `ball`. `append` returns `Answer{term, ok, match}`. The parameters `commit` and `match` hide the attributes of the same name, so write `this->commit` and `this->match` for the attributes.
- JavaScript: an entry is an array `[term, ball]`, and `append` returns an array `[term, ok, match]`.
