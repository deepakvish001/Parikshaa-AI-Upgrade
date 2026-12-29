Write `static Comparator<Parcel> dispatchOrder()` in the class `Dispatch`. `Parcel` has getters `id()`, `city()`, `priority()` (`1` most urgent) and `weight()`.

Parcel `a` goes before `b` by these rules, each used only when the ones above are equal:
1. smaller `priority`;
2. `city` earlier in alphabetical order;
3. smaller `weight`;
4. smaller `id`.

The program keeps waiting parcels in a `TreeSet` built with your comparator, sends the first one when asked, and at the end lists those still waiting.
