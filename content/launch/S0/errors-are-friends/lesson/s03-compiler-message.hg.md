Ye raha ek C++ program jisme `cout` line ke aakhir me semicolon chhoot gaya, aur `g++` kya kehta hai:

```text
main.cpp:6:37: error: expected ';' before 'return'
    6 |     cout << "Cups: " << cups << "\n"
      |                                     ^
      |                                     ;
    7 |     return 0;
```

Ise teen hisson me padho: `main.cpp:6:37` matlab **file, line 6, column 37**. `error:` batata hai ki ye error hai, warning nahi. `expected ';' before 'return'` **kaaran** hai. Chhota `^` jagah dikhata hai, aur `g++` wo `;` bhi dikhata hai jo use chahiye tha.

Java wahi baat apne shabdon me kehti hai:

```text
Main.java:4: error: ';' expected
        System.out.println("Cups: " + cups)
                                           ^
1 error
```

Compiler messages ke teen niyam:

- **Pehle pehli error theek karo.** Ek galti neeche das messages bana sakti hai. Upar wali theek karo aur dobara compile karo.
- **Upar wali line bhi dekho.** Chhoota `;` aksar agli line ki shuruaat par bataya jaata hai, kyunki compiler ne wahan dhyaan diya.
- **Sirf line number nahi, shabd padho.** `expected ';'`, `was not declared`, `cannot find symbol` har ek galti ki kism batata hai.
