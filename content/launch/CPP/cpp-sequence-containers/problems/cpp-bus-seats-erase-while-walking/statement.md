A town bus keeps a list of its riders in the order they boarded. A rider has a ticket number and the number of the stop where they get down.

**Write the function `getDown(bus, stop)`.** `bus` is a `vector<Rider>`, and `Rider` has `int ticket` and `int stop`. Remove **every** rider whose stop is `stop`, keep the others in the same order, and return the tickets of the removed riders, in the order they stood in the list.

The program around the function makes riders board and calls it at each halt. It prints how many got down, their tickets and how many are still inside. At the end it prints the tickets still inside.
