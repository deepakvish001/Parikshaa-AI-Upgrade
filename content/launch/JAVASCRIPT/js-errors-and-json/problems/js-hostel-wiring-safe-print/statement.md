The hostel app keeps rooms, students and floors as objects and arrays that point to each other. A room points to its floor, and the floor points back to the room, so `JSON.stringify` throws an error.

**Write the function `safeStringify(root)`.** It returns the JSON text of `root` as `JSON.stringify` writes it, with two changes:

- a value that is an object or array **already open on the path from `root` to it** (itself or one of its parents) is written as `"[Circular]"`;
- a property or array item whose value is `undefined` is written as `"[Missing]"`.

The same object seen twice on **different** paths is not circular: write it in full both times. Do not change the objects. The program calls the function twice and prints the text.
