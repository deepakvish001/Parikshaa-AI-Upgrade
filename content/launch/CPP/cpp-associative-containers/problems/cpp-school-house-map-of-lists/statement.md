Group students into houses, where a new house is made just by a student joining it and a house with **no students does not exist**.

**Write the class `Houses`** with four functions:

- `void join(const string& house, int roll)`: the student `roll` is added at the end of the list of `house`.
- `vector<int> members(const string& house) const`: the rolls of that house in the order they joined, or an empty vector.
- `void leave(const string& house)`: the student who joined that house last (and is still there) leaves. If the house does not exist, nothing happens.
- `vector<pair<string, int>> board() const`: every existing house with its number of students, in alphabetical order of names.

The program around the class is written for you.
