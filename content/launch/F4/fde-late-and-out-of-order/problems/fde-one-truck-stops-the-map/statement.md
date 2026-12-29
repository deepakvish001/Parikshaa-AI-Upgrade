Handle a queue of messages so that one bad message can never stop the others.

A fish exporter's truck map stood still from 2 in the night. One box had sent the temperature `"-1x8"`; our program fell over that message, started again, and fell again until morning.

**Write `drain(queue, handle, max_tries)`.** `queue` is a `collections.deque` of messages (dicts with an `id` of their own), the oldest at the left. Take the front message and call `handle(message)`:

- It returns: the message is done and leaves the queue.
- It raises `Unreadable`: it will never work. The message goes to the dead letters at once.
- It raises `Down`: the service itself is away. Put the message back at the **front** and stop. This call is not a try.
- It raises **any other** exception (`Busy`, `KeyError`, …): it may work later. The message goes to the **back** of the queue, or to the dead letters if this was its try number `max_tries`.

Go on until the queue is empty or the service is down.

**Return the dead letters in the order in which they were made**, each a dict:

- `message`: the message exactly as it came;
- `tries`: how many tries it had, the last one included;
- `reason`: the class name of its last exception, `type(e).__name__`.
