In Java, `==` on objects asks "is this the same object?", not "is this the same value?". That matters for 3 everyday types.

**`Integer` and other boxed numbers.** A `List<Integer>` or a `Map<String, Integer>` holds objects. Java keeps 1 shared object for each value from -128 to 127, the **Integer cache**, so `==` happens to work there and fails above it:

```text
Java (OpenJDK 21, default settings):
Integer 127 == Integer 127: true
Integer 128 == Integer 128: false
Integer 128 equals Integer 128: true
```

Every small sample passes, which makes this bug hard to see. Use `.equals(...)`, or unbox to `int` first.

**`String` and arrays.** `==` compares references. 2 strings with the same text, 1 built at run time, gave `s1 == s2: false` and `s1.equals(s2): true` on our machine. Use `.equals` for strings and `Arrays.equals` for arrays.

In C++, `==` on `int` and on `std::string` compares values. The trap is C strings: after `char a[] = "abc", b[] = "abc";`, `a == b` compares 2 addresses and gave `0`, false. Use `strcmp(a, b) == 0`, or `std::string`.
