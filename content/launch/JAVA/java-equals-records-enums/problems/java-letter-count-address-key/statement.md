A post office counts the letters waiting for every door. A door is named by two numbers: the `area` and the `house`. House `5` of area `9` and house `9` of area `5` are **different** doors.

**Write the class `Address`** with the constructor `Address(int area, int house)`, so that two objects with the same numbers work as one key of a `HashMap`.

The program around the class is written for you. It keeps a `HashMap<Address, Integer>` and builds a new `Address` for every request:

- `1 area house`: one more letter arrives for that door. It prints the number now waiting there.
- `2 area house`: it prints the number waiting there, `0` if there are none.
- `3 area house`: the postman takes all letters of that door away. It prints how many he took, `0` if there were none.

After all requests it prints the number of doors that still have letters.
