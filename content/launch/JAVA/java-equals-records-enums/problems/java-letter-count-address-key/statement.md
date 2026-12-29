Write the class `Address` with the constructor `Address(int area, int house)`, so that two objects with the same numbers work as one key of a `HashMap`. House `5` of area `9` and house `9` of area `5` are **different** doors.

The program keeps a `HashMap<Address, Integer>` of waiting letters and builds a new `Address` for every request:
- `1 area house`: one more letter arrives; prints the number now waiting.
- `2 area house`: prints the number waiting, `0` if none.
- `3 area house`: the postman takes all letters; prints how many, `0` if none.

After all requests it prints the number of doors that still have letters.
