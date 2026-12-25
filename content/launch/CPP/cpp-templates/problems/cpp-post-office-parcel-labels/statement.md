A post office machine makes a label and a fee for different kinds of things. Numbers are all handled alike, but a yes or no answer and a name need their own rules.

**Write the class template `Parcel<T>`** with two static functions, `static string label(const T& v)` and `static long long fee(const T& v)`:
- For a number type (the program uses `int` and `long long`): the label is `NUMBER v D` where `D` is how many digits `v` has, without a minus sign; `0` has 1 digit. The fee is `D`.
- For `bool`: the label is `EXPRESS` for `true` and `ORDINARY` for `false`. The fee is `25` for express and `5` for ordinary.
- For `string`: the label is `NAME W L` where `W` is the word in capital letters and `L` its length. The fee is `2 * L`.

The program around the class reads the items, and also adds up the fees of whole bags of one type.
