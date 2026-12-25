At a college fair every stall is an **object** such as `{ name: "chaat" }`. Two stalls may have the same name and still be two stalls. A stall can be **renamed**, and it stays the same stall. A **copy** of a stall is a new stall with no coupons.

**Write the function `makeBox()`.** It returns an object with three methods:
- `give(stall, c)` adds `c` coupons to that stall and returns its total;
- `total(stall)` returns the coupons of that stall, `0` if it never got any;
- `served()` returns how many different stalls have got coupons.

**Do not add anything to a stall object.** The program around your function makes the stalls, renames and copies them, calls your methods, and prints what they return.
