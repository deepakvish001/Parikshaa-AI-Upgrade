The hostel mess keeps washed plates in a rack. A new plate goes on the **top**, and a student also takes the plate from the top. The rack holds at most `cap` plates.

**Write the four functions of the rack.** The type is given:

`typedef struct { int item[101]; int cap; int size; } Rack;`

`item[0]` is the bottom plate and `size` is the number of plates now.

- `void rack_init(Rack *r, int cap)` makes an empty rack that holds `cap` plates.
- `int rack_push(Rack *r, int plate)` puts `plate` on top and returns `1`. If the rack is full it changes nothing and returns `0`.
- `int rack_pop(Rack *r, int *plate)` removes the top plate, stores its number in `*plate` and returns `1`. If the rack is empty it returns `0`.
- `int rack_peek(const Rack *r, int *plate)` stores the top number in `*plate` and returns `1`, but removes nothing. If the rack is empty it returns `0`.

Keep everything inside the struct: no global variables. At the end the program copies the rack and empties only the copy, so the first rack must stay as it was. `main` is written for you.
