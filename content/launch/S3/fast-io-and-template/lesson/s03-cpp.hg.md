`main` ki shuruaat me, kisi bhi input ya output se pehle, 2 lines rakho:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
```

1st line `cin` aur `cout` ko har item C ke stdio se guzaarne ki jagah apne buffers rakhne deti hai. 2nd line `cin` ko har read se pehle `cout` flush karne se rokti hai. Phir `endl` nahi, `'\n'` chhapo: uska "abhi flush" wala hissa lagbhag kabhi nahi chahiye.

**Unsync ke baad kabhi mat milao.** Sync band hone par `cout` aur `printf` ke 2 alag buffers hote hain, har ek bharne par ya program khatam hone par flush hota hai. Lines order se bahar aa sakti hain:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
cout << "line 1 (cout)\n";
printf("line 2 (printf)\n");
cout << "line 3 (cout)\n";
printf("line 4 (printf)\n");
```

Hamari machine (GCC 13) par isne ye chhapa:

```text
line 1 (cout)
line 3 (cout)
line 2 (printf)
line 4 (printf)
```

`cin` ko `scanf` ke saath milana aur bura hai: dono input ka apna block padhte hain, to ek wo numbers nahi dekhta jo doosre ne le liye. Har file me 1 parivaar use karo.

> **Note:** Interactive problems me judge aur input bhejne se pehle aapke sawaal ka intezaar karta hai. Wahan har sawaal ke baad flush zaroori hai, `cout << flush` ya `endl` se.
