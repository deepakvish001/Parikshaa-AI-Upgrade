Java me objects par `==` poochhta hai "kya ye wahi object hai?", na ki "kya ye wahi value hai?". Ye roz ke 3 types ke liye maayne rakhta hai.

**`Integer` aur doosre boxed numbers.** `List<Integer>` ya `Map<String, Integer>` objects rakhte hain. Java -128 se 127 tak har value ke liye 1 shared object rakhta hai, **Integer cache**, to wahan `==` sanyog se chal jaata hai aur uske upar fail hota hai:

```text
Java (OpenJDK 21, default settings):
Integer 127 == Integer 127: true
Integer 128 == Integer 128: false
Integer 128 equals Integer 128: true
```

Har chhota sample pass hota hai, isliye ye bug dikhna mushkil hai. `.equals(...)` use karo, ya pehle `int` me unbox karo.

**`String` aur arrays.** `==` references milata hai. Same text wali 2 strings, jinme 1 run time par bani, ne hamari machine par `s1 == s2: false` aur `s1.equals(s2): true` diya. Strings ke liye `.equals` aur arrays ke liye `Arrays.equals` use karo.

C++ me `int` aur `std::string` par `==` values milata hai. Jaal C strings hain: `char a[] = "abc", b[] = "abc";` ke baad `a == b` 2 addresses milata hai aur `0`, false, diya. `strcmp(a, b) == 0` use karo, ya `std::string`.
