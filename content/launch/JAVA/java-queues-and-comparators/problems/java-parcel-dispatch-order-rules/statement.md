The dispatch desk of a post office always sends the most urgent parcel first. A parcel has an `id`, a `city`, a `priority` (`1` is the most urgent) and a `weight`.

Parcel `a` goes before parcel `b` by these rules, each used only when the ones above are equal:

1. smaller `priority`;
2. `city` earlier in alphabetical order;
3. smaller `weight`;
4. smaller `id`.

**Write the method `static Comparator<Parcel> dispatchOrder()`** in the class `Dispatch`. `Parcel` has the getters `id()`, `city()`, `priority()` and `weight()`.

The program around it is written for you. It keeps the waiting parcels in a `TreeSet` built with your comparator, adds parcels, sends the first one when asked, and at the end lists those still waiting.
