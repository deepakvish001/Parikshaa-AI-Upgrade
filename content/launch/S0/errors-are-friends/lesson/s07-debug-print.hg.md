Jab output galat ho aur kyun samajh na aaye, to **program se hi poochho ki wo kya kar raha hai.** Ek line jodo jo shak wali jagah par variables ki values chhaape:

- C++: `cerr << "DEBUG seats=" << seats << "\n";`
- Java: `System.err.println("DEBUG seats=" + seats);`

`cerr` aur `System.err` **error stream** me likhte hain, normal output me nahi. Run dabane par Studio inhe alag dikhata hai, aur judge sirf normal output milaata hai. Line `DEBUG` se shuru karo taaki aasani se mil jaaye.

Tareeke ke chaar kadam hain:

1. Andaaza lagao ki value pehli baar kahan galat hoti hai.
2. Wahan variables chhapo.
3. Chalao aur chhapi values ko haath se nikaali values se milao.
4. Bug mil jaaye to theek karo aur submit se pehle **har debug line hata do**.

> **Note:** Debug `cerr` ya `System.err` se karo, kabhi `cout` ya `System.out` se nahi. Bhoola hua `cout << "DEBUG..."` aapke jawab ka hissa ban jaata hai aur Accepted ko Wrong Answer bana deta hai.
