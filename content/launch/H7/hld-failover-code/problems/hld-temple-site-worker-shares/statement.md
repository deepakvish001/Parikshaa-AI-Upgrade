**Write a class `Workers` that decides which pages of a temple's site get a worker, so that one slow service cannot take them all.**

A page needs one worker until it ends, and calls one service: `darshan`, `rooms` or `prasad`, for example. Each service has three numbers:

- `keep`: this many workers are held ready for it;
- `most`: at most this many of its pages run at the same time;
- `line`: at most this many of its pages wait.

The program makes one `Workers(total, services)`, where `services` is a dict from name to the tuple `(keep, most, line)`. The `keep` values add up to at most `total`.

**A page may start** when both hold:

- fewer than `most` pages of its service are running;
- after it starts, the idle workers are still enough to bring **all** services together up to their `keep` running pages, this page counted as running.

Write three methods:

- `arrive(page, service)`: if the page may start, it runs, even when others wait: return `"run"`. If not, and fewer than `line` pages of its service wait, it waits: return `"wait"`. Otherwise return `"refused"` and forget it.
- `finish(page)`: a running page ends and its worker is idle. Among **all** waiting pages, take the one that arrived first **among those that may start now**. It runs: return its name. If there is none, return `None`. Never start more than one page.
- `leave(page)`: a waiting page is closed by its user. Remove it, return nothing. No page starts.

**In Java, C++ and JavaScript.**

- `services` is a map from name to an object with `keep`, `most` and `line`: a `Service` in Java (read as `s.keep()`) and C++, `{ keep, most, line }` in a `Map` in JavaScript.
- For `None`, `finish` returns `null` in Java and JavaScript. In C++ it returns an `optional<string>`, and `nullopt` stands for `None`.
