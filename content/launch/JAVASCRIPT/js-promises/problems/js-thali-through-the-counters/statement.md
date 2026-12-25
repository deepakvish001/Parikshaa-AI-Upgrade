In the hostel mess a thali moves past a row of counters. It starts with `start` grams of food, and every counter changes the amount.

**Write the function `passThali(start, counters)`.** `counters` is an array of functions. Each one takes the current grams and gives the new grams: sometimes as a plain number, sometimes as a **promise** that fulfils later.

Call the counters one after another, in the order of the array. A counter may be called only when the counter before it has finished, and it must get that counter's number. Return a promise of the grams after the last counter. With no counters it fulfils with `start`.
