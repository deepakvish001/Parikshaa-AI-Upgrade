Passengers reach a platform through two gates. The guard lets `a` people in from the main gate, then `b` people from the side gate, then `a` from the main gate again, and so on. When one gate has nobody left, everyone still waiting at the other gate comes in, in order.

**Write the function `merge_gates(main_gate, side_gate, a, b)`.** The first two arguments are **iterators** over ticket numbers. Return the list of ticket numbers in the order they reach the platform. A turn may find fewer people than it allows: they still come in.

The program around the function is written for you.
