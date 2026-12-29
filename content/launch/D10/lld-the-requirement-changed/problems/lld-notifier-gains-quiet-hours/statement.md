**Extend the working `Notifier` so that messages can wait for a better time**, and write the first two rules for waiting, `QuietHours` and `DailyDigest`. The code in your editor already does everything below except the new part.

What works today and must stay:

- `Notifier(sender)` sends through the given `Sender`: `send(user, texts)` delivers a list of texts in one call.
- `follow(user, topic)` and `unfollow(user, topic)` return `false` when nothing changes.
- `publish(now, topic, text, urgent)` sends the text to every follower of the topic.

What is new (all times are whole minutes from the start of day 0; a day has `1440`):

- The interface `Rule` is given. `releaseAt(now)` returns the first minute, `now` or later, at which a message may go.
- `QuietHours(from, to)`: from minute `from` of a day up to, not including, minute `to`, messages wait until `to`. When `from > to`, the quiet time goes over midnight.
- `DailyDigest(at)`: messages wait for the next minute `at` of a day. At minute `at` itself they may go.
- `addRule(user, rule)` adds a rule to a user, who may have many.
- When a message is published, its release minute is fixed for each follower: begin with `now`, and give the answer of each rule to the next, in the order they were added. Rules added later do not touch it. An `urgent` message skips all rules.
- `tick(now)` sends all that is released: for each user the texts with a release minute up to `now`, **in one call**, in the order they were published. Nobody gets an empty call. Users come in the order in which their first `follow` or `addRule` came.
- `publish` ends with the same work as `tick(now)`.
- `waiting(user)` returns how many texts are not sent yet. `unfollow` does not remove them.

The program has a rule of its own, `EverySlot`.

In Python the methods are `release_at` and `add_rule`.
