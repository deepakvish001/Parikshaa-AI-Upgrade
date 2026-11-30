Statement ka **Input** section padho aur har value ka ek read likho, usi kram me, constraints wale type ke saath. Jaise:

> Pehli line me ek naam aur ek umar hai. Doosri line me ticket ka daam hai, 10^10 tak.

| Value | Type (constraints se) | C++ | Java |
|---|---|---|---|
| name | ek shabd | `cin >> name;` | `in.next()` |
| age | chhota poora number | `cin >> age;` | `in.nextInt()` |
| price | 10^10 tak | `long long price; cin >> price;` | `in.nextLong()` |

Aage badhne se pehle teen check:

1. Statement jaisa **hi kram**.
2. Sabse badi value ke liye **sahi type**.
3. **Shabd ya line?** Agar value me spaces ho sakte hain, to line padho.

Phir jo padha use ek baar chhaap kar pakka karo, aur submit se pehle wo print hata do.
