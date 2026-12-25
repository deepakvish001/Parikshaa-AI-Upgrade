A hostel gives every student a laundry bag. The warden writes down who owns it and how many clothes are inside.

**Write the class `LaundryBag`.**

- `new LaundryBag(owner)` makes an empty bag. It has two fields: `owner` (the name) and `clothes` (a number, `0` at the start).
- `add(k)` puts `k` more clothes in the bag.
- `takeOut(k)` removes `k` clothes and returns `true`. If the bag holds fewer than `k`, nothing changes and it returns `false`.

The program around the class is written for you. It makes one bag per student and reads the fields `owner` and `clothes` directly.
