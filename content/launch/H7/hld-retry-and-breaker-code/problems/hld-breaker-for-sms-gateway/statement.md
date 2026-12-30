**Write a class `Breaker` that stands between a clinic's app and an SMS gateway, and stops calling the gateway while it is down.**

The program makes one `Breaker(limit, rest, probes)` and calls two methods. `now` is the time in seconds; it never goes back.

- `allow(now)` is asked before each message. Return `False` to refuse it at once. Return a **token** to send it: any value that counts as true, `True` itself or a number you choose.
- `done(now, ok, token)` is called when the answer to a sent message comes. `ok` says whether the gateway took it, and `token` is the value `allow` returned for that message. Answers can come late, and in any order.

The breaker is in one of three states and starts **closed**.

- **Closed:** every message is sent. After `limit` failures in a row it opens. A success sets the count of failures to 0.
- **Open:** every message is refused. When `rest` seconds or more have passed since it opened, the next `allow` makes it half open and is answered by the rules of half open.
- **Half open:** the first `probes` messages are sent and all others are refused. When all `probes` of them have succeeded, the breaker closes, with 0 failures. One failure opens it again, and `rest` is counted anew from that moment.

**Late answers count for nothing.** Ignore a `done` whose message was sent before the last change of state. The token is there to tell you.

**In Java, C++ and JavaScript.**

- Java and C++: `allow` returns a `long` (`long long`). `0` refuses the message; any other number sends it and is its token.
- JavaScript: `allow` returns `false` to refuse. `true` or any number except `0` sends the message and is its token.
