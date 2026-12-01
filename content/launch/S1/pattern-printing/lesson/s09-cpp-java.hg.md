- **Newline ke bina chhaapna.** C++ `cout << "*";` use karta hai aur row `cout << "\n";` se khatam karta hai. Java `System.out.print("*");` use karta hai aur row `System.out.println();` se khatam karta hai. Java me andar wale loop ke andar `println` sabse purani galti hai: har star apni alag line par jaata hai.

```cpp
cout << "*";     // stays on the same line
cout << "\n";    // ends the row
```

```java
System.out.print("*");   // stays on the same line
System.out.println();    // ends the row
```

- **Trailing spaces**, dono me: strict checker wala judge line ke aakhri character ke baad ke space par WA deta hai. Statement ke output niyam padho; shak ho to koi space mat chhaapo.
- **Speed.** Bade patterns bahut saare characters chhaapte hain. C++ me `"\n"`, `endl` se tez hai, kyunki wo har baar output flush bhi karta hai. Java me bahut saari `print` calls dheemi hain; output banane ka tez tareeka aage ke chapter me aata hai.
- **Shortcuts hain:** C++ `string(k, '*')` aur Java `"*".repeat(k)` ek saath k stars banate hain. Abhi ke liye loop likho: loop me hi ginti dikhti hai.
