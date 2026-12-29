**Write the class `Broker`**, which passes messages from topics to groups of readers, gives failed ones out again, and puts hopeless ones aside.

Given are `Message` (its `id` and `text`, which never change) and two interfaces that the program implements:

- `RetryRule` has `waitAfter(tries)`: how many seconds a message waits after its failed try number `tries` (1, 2, …).
- `DeadBox` has `take(topic, group, message)`: it receives a message that is given up.

`Broker(maxTries, retryRule, deadBox)`:

- `subscribe(topic, group)` lets the group read the topic. It gets every message published there from now on, none from before. Returns true, or false when it already reads this topic.
- `publish(topic, text)` returns the id of the new message. Ids are 1, 2, 3, … over all topics of this broker. A topic that nobody reads is fine.
- `poll(topic, group, now)`: of the group's waiting messages whose time has come, returns the one with the smallest id, or nothing (`null`; `None` in Python, `nullopt` in C++). A new message may be read at once. The message is now **out**: this group does not get it again until it fails.
- `ack(topic, group, id)`: the message is done for this group. Returns true, or false when it is not out for this group.
- `fail(topic, group, id, now)`: the try failed. Returns false and does nothing when the message is not out for this group. Otherwise returns true. After its `maxTries`-th failed try it goes to the dead box, once, and never comes back. After an earlier one it waits again and may be read from `now + waitAfter(tries)` on.
- `pending(topic, group)`: how many messages are waiting or out.

**Every pair of topic and group stands alone**: what one group does with a message changes nothing for another, and a group that reads two topics has a line in each. For a pair that never subscribed, `poll` returns nothing, `ack` and `fail` false, `pending` 0.

In Python: `max_tries`, `wait_after`.
