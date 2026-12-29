**Write the classes `TripDirector`, `TextPlanBuilder` and `CostSheetBuilder`**: one recipe for a trip, from which one builder makes a plan as text and another makes a price.

Two things are given. `Stop` has `city`, `km` (the ride to it from the place before) and `nights`. The interface `TripBuilder` has the three steps `travel(from, to, km)`, `stay(city, nights)` and `meal(place)`.

`TripDirector(home)` has one method, `plan(stops, backKm, builder)`. It calls the steps of any `TripBuilder` in this order:

- For each stop: `travel` from the place before (first from `home`) to the city. Then `stay` when `nights` is above `0`, otherwise `meal` in that city.
- At the end: `travel` from the last city to `home`, with `backKm`.
- Right after every `travel` of **more than `300`** km, also the last one: `meal("highway")`.
- Without stops it calls nothing.

It must not change the list of stops, which is used again.

`TextPlanBuilder()` starts on day `1`. `lines()` returns the lines so far, in order, as a list the caller may change without harm. D is the day:

- `travel`: `day D ride FROM TO KM`
- `meal`: `day D meal PLACE`
- `stay`: `day D stay CITY NIGHTS`, and after it the day grows by `nights`

`CostSheetBuilder(perKm, perNight, perMeal)` has `total()`, the price so far. In a stay of `3` nights or more, one night is free.

A builder goes on when it gets a second plan: days, lines and price continue. The program also brings builders of its own.

In Python the last number is called `back_km`.
