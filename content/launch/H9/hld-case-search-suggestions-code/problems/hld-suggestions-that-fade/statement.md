**Write a class `Suggestions` that offers the most wanted folk songs for the letters typed so far, from lists made ahead of time.**

The program makes one `Suggestions(k, keep, period, spellings)`. `spellings` is a dict: each phrase, and the list of all its spellings (the phrase itself is one of them). A spelling belongs to one phrase only. The methods get only known names: `searched` any of these spellings, `block` and `unblock` always the phrase itself. `now` is a time in seconds and never goes back.

- `searched(now, spelling)`: somebody searched with this spelling. The count of its **phrase** grows by 1.
- `block(phrase)` and `unblock(phrase)`: from now on the phrase is blocked, or no longer blocked. Blocking a blocked phrase, or unblocking a free one, changes nothing.
- `build(now)`: makes the lists again, all of them.
- `suggest(prefix)`: returns a list of phrases.

**Counts fade.** Time is cut into periods; `now` lies in period number `now // period`. At the start of each new period every count is halved and rounded down, also when nobody searches. So after three new periods a count of 9 is 4, then 2, then 1.

**What `build` makes.** For each prefix, a list of the best `keep` phrases that

- have at least one spelling that begins with the prefix (a whole spelling is a prefix of itself),
- have a count of 1 or more at `now`, and
- are not blocked at that moment.

A higher count comes first; equal counts go in alphabetical order of the phrase. A phrase stands in a list once, however many of its spellings fit.

**What `suggest` returns.** Take the list of the last `build` for this prefix, leave out every phrase that is blocked **now**, and return the first `k` of the rest, or fewer if there are fewer. Return `[]` when there was no `build` yet or no such list.

So searches, fading and `unblock` never change a list before the next `build`, but `block` works at once. A blocked phrase is still counted when it is searched.

**In Java, C++ and JavaScript.**

- `spellings` is a `Map<String, List<String>>` in Java, a `map<string, vector<string>>` in C++, and a `Map` from each phrase to an array in JavaScript.
- `suggest` returns a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript. Where the statement has `[]`, return an empty one.
- JavaScript: compare phrases with `<`, not with `localeCompare`, which orders `-` in another way.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
