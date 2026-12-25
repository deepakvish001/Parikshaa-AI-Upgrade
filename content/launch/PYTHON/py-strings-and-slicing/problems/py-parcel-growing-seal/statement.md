A post office seals the label of a parcel by moving its letters forward in the alphabet. The **first letter** of the label moves `k` places, the **second letter** `k + 1` places, the third `k + 2`, and so on. After `z` comes `a` again, and after `Z` comes `A`. A small letter stays small and a capital stays capital.

Every other character (digit, space, punctuation) stays as it is and is **not counted**: it does not make the shift grow.

**Write the function `seal(label, k)`** that returns the sealed label.
