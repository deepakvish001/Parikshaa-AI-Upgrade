**`TripDirector`, `TextPlanBuilder` aur `CostSheetBuilder` classes likho**: trip ki ek recipe, jisse ek builder text mein plan banata hai aur doosra daam.

Do cheezein di hui hain. `Stop` mein `city`, `km` (pichhli jagah se wahan tak ki ride) aur `nights` hain. `TripBuilder` interface mein teen steps hain: `travel(from, to, km)`, `stay(city, nights)` aur `meal(place)`.

`TripDirector(home)` ka ek method hai, `plan(stops, backKm, builder)`. Wo kisi bhi `TripBuilder` ke steps is kram mein call karta hai:

- Har stop ke liye: pichhli jagah se (pehle `home` se) us city tak `travel`. Phir `nights` `0` se upar ho to `stay`, warna usi city mein `meal`.
- Aakhir mein: aakhri city se `home` tak `travel`, `backKm` ke saath.
- **`300` se zyada** km wale har `travel` ke turant baad, aakhri ke baad bhi: `meal("highway")`.
- Bina stops ke wo kuch call nahi karta.

Wo stops ki list ko na badle, kyunki list phir istemal hoti hai.

`TextPlanBuilder()` day `1` par shuru hota hai. `lines()` ab tak ki lines kram se return karta hai, aisi list mein jise caller bina nuksaan ke badal sake. D din hai:

- `travel`: `day D ride FROM TO KM`
- `meal`: `day D meal PLACE`
- `stay`: `day D stay CITY NIGHTS`, aur uske baad din `nights` se badhta hai

`CostSheetBuilder(perKm, perNight, perMeal)` mein `total()` hai, ab tak ka daam. `3` ya zyada nights ke stay mein ek night muft hai.

Builder ko doosra plan mile to wo aage chalta hai: din, lines aur daam jaari rehte hain. Program apne builders bhi laata hai.

Python mein aakhri number ka naam `back_km` hai.
