A phone company has `n` phones. Phone `i` forwards every call to phone `f_i`, which may be `i` itself. Forwarding takes exactly one second.

At second `0`, one call starts on **every** phone, `n` calls in all. After each second, every call has moved from its phone to the phone that one forwards to. Calls never end and never disturb each other, so one phone can hold many calls.

You get `q` questions. Each has a phone `u` and a time `t`: look at the call that **started on phone `u`**. At second `t`, **how many calls are on the same phone as this call**, counting the call itself?

Write the function `sharedRings(forward, queries)` (in Python and C: `shared_rings`) that returns the answers in order.
