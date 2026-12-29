**Write the class `Gate`** at which fan threads wait while it is shut. `Gate(make_event)` starts shut. `make_event()` gives an object that works like `threading.Event`; use it for all waiting.

- `pass_gate()` is called in the fan's own thread. It returns when the fan may walk in.
- `open_gate()` opens the gate: all waiting fans walk in, and later fans walk straight in.
- `close_gate()` shuts it: fans who come after this wait.
- `let_waiting_in()` is for a shut gate: exactly the fans waiting **now** walk in, and the gate stays shut. On an open gate it changes nothing.

The program around the class makes the gates, starts the fans and prints.
