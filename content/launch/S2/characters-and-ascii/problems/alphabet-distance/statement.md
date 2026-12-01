In Kota, the city bus **Ring 26** drives round a circular road with 26 stops, named `a` to `z`. It only goes **forward**: from `a` to `b`, from `b` to `c`, and so on, and from `z` it goes on to `a` again.

A conductor, Mr. Meena, sells tickets by the number of stops. For each trip he knows the stop where the passenger gets on, `a`, and the stop where the passenger gets off, `b`.

**For each trip, print how many stops the bus moves forward from `a` to `b`.**

If `b` comes before `a` in the alphabet, the bus has to go round past `z`. So from `y` to `c` the bus rides 4 stops, and from `b` to `a` it rides 25 stops. If `a` and `b` are the same stop, print 0.

Write the function `forwardDistance(a, b)`. It gets the two letters and returns a number from 0 to 25. The program around it reads the trips and prints each answer on its own line.
