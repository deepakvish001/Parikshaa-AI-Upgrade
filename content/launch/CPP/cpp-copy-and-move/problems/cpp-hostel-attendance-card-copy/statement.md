A hostel keeps a `MealCard` for each student. A card has `n` slots, and each slot holds a number of plates. The card stores them in an array made with `new[]`, and also counts in `edits` how many times a slot was written.

The warden sometimes makes a **copy** of a card. The copy starts with the same slots and the same `edits`, but from then on **writing on one card must not change the other**.

**Write the copy constructor `MealCard(const MealCard& other)`.** The rest of the class, with its destructor, is written for you.
