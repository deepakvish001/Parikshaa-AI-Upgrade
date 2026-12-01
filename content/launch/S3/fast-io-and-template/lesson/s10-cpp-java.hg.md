**C++:**

- `main` ko `ios::sync_with_stdio(false);` aur `cin.tie(nullptr);` se shuru karo, aur lines `endl` nahi, `'\n'` se khatam karo.
- Uske baad `scanf`/`printf` ko `cin`/`cout` ke saath kabhi mat milao: lines order se bahar aati hain ya input gaayab hota hai.
- `main` ke lautne par `cout` flush hota hai. Crash ke baad buffer kho jaata hai, to Runtime Error chhape gaye se kam output dikha sakta hai.
- `cin >> n` ke baad `getline` se pehle `cin.ignore(...)` ya `cin >> ws` chahiye.

**Java:**

- `BufferedReader` + `StringTokenizer` se padho, ya sabse bade inputs ke liye `DataInputStream` byte reader se. `Scanner` nahi.
- `PrintWriter(new BufferedOutputStream(System.out))` se likho aur aakhir me `out.flush()` bulao.
- `System.out.println` ko `out` ke saath mat milao. Debug `System.err` par jaata hai.
- `readLine()` line bina `'\n'` ke lautata hai, aur end par `null`. Ye `'\r'` bhi hata deta hai, jo C++ `getline` rakh leta hai.

**Dono:** judge sirf stdout padhta hai. stderr par debug verdict nahi badalta, par time leta hai.
