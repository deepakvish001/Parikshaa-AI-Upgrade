Write `template <typename T>` just before a function or a class. (`template <class T>` means the same.)

**How it works.** A template is a recipe, not code. When you call `largerOf(3, 8)`, the compiler sees that `T = int` and writes a real `int` version. Call it with strings, and it writes a second, string version. This is called **instantiation**. It all happens at compile time, so a template costs nothing at run time: `vector<int>` stores plain 4-byte `int` values, side by side.

**Deduction.** For a function, the compiler usually works out `T` from the arguments. `largerOf(3, 2.5)` does not compile: `T` cannot be `int` and `double` at once. Say it yourself: `largerOf<double>(3, 2.5)`. For a class you write the types: `Pair<string, int>`.

**The STL is templates.** `vector<T>`, `map<K, V>`, `set<T>`, `pair<A, B>` and `priority_queue<T>` are class templates. `sort`, `max` and `swap` are function templates. `set<T>` needs `T` to have `<`, which is why `set<Point>` failed until we wrote `operator<` in the last chapter.

**Reading a template error.** Put a `Point` with no `operator<` into a `set` and g++ prints about 50 lines, most of them about library files. Read only 2:

1. the line with **your file name** that ends in `required from here`: it points to your line, here `s.insert({1, 2});`;
2. the first line with **`error:`**: `no match for 'operator<' (operand types are 'const Point' and 'const Point')`.

So the fix is to give `Point` an `operator<`. Ignore the `note: candidate` lines below; they list everything the compiler tried.

**Worked example 1: a generic function and a generic Pair.** `largerOf` works for `int`, `double` and `string`. `Pair<A, B>` holds any 2 types, and `swapped()` returns a `Pair<B, A>`: ("Asha", 91) becomes (91, "Asha"). In Java the same program uses `Integer` and `Double`, because Java generics take only object types, as the next section explains.
