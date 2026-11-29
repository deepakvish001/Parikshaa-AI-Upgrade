- `break`, `continue` aur `do-while` ka **syntax ek jaisa** hai dono bhashaon me.
- **`break` sirf andar wale loop se nikalta hai**, dono me. Yahan ye `j` loop rokta hai; `i` loop chalta rehta hai:

```cpp
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (j == 2) break;   // leaves only the j loop
        cout << i << j << " ";
    }
}
// prints: 11 21 31
```

- **Java me labeled break hai.** Loop se pehle `outer:` jaisa label, aur andar `break outer;`, dono loops se ek saath nikal jaata hai:

```java
outer:
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        if (i * j == 4) break outer;   // leaves both loops
    }
}
```

Ise kam use karo: isse flow samajhna mushkil hota hai. Bahar wale loop me jaancha gaya flag zyada saaf hai, aur baad me chhote function se `return` sabse saaf hai. C++ me labeled break nahi hai.
- **Flags:** C++ `bool` use karta hai, Java `boolean`.
