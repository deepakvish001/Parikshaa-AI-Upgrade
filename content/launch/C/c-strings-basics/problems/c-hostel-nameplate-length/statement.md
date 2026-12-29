**Write the function `int name_length(const char *s)`.** It returns the number of characters of `s` before the first `'\0'`. Find it yourself by walking the array.

In C a word is stored in a `char` array, and one extra byte with the value `0`, written `'\0'`, marks where it ends. The same array is used for one name after another, so **letters of an older, longer name may still lie after the `'\0'`**.

The program around the function is written for you: it reads the names and prints what your function returns.
