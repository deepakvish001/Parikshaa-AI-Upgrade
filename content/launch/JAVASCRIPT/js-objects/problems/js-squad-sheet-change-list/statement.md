The secretary of a cricket club saves the squad sheet, a nested object, every week. The captain wants a short list of what changed since last week.

**Write the function `changes(before, after)`.** Both arguments are plain objects. It returns an array of strings, one for each change. A path is the keys joined by dots.
- `- path` for a key that is in `before` and not in `after`;
- `~ path` for a key that is in both but holds a different value;
- `+ path` for a key that is in `after` and not in `before`.

If a key holds a **plain object on both sides**, do not report the key: compare the two objects and report what changed inside. In every other case the two values are compared as a whole. Arrays are equal if they have the same values in the same order; objects inside arrays are equal if they have the same keys and values, in any key order.

**Order of the list:** go through the keys of `before` in their order, finishing all changes inside a key before the next one. After them come the new keys, in the order of `after`.

The program around the function is written for you.
