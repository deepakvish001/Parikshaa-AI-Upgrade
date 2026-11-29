Hal kiye udaharan 1 aur 2 C++ templates aur `==` ke jaal wale sections me hain. Ye raha 3rd.

**Hal kiya udaharan 3: apna generic stack.** `MyStack<T>` apne items `vector<T>` (C++) ya `ArrayList<T>` (Java) me rakhta hai. `push` aakhir me jodta hai, aur `pop` aakhri item hata kar lautata hai, to items ulte kram me nikalte hain. Wahi class 2 baar chalti hai:

- `MyStack<int>` / `MyStack<Integer>`: 1, 4, 9, 16, 25 push karo, aur unhe 25 16 9 4 1 ki tarah pop karo;
- `MyStack<string>` / `MyStack<String>`: "one code many types" ke words push karo, aur unhe "types many code one" ki tarah pop karo.

Andar jo hota hai wo alag hai:

| | C++ | Java |
|---|---|---|
| 2 types ke liye `MyStack` | 2 classes, compile time par bani | 1 class, uske items `Object` me erase |
| `push(i * i)` | saada `int` rakhta hai | `int` ko `Integer` me box karta hai |
| Types milaana | `nums.push("x")` compile nahi hota | `nums.push("x")` compile nahi hota |

Dono bhashayein galat type compile time par pakad leti hain. Har `push` par boxing ki keemat sirf Java chukata hai.

> **Note:** Asli auzaar C++ me `stack<T>` aur Java me `ArrayDeque<T>` hain. Apna sirf seekhne ke liye likho, ya jab tumhe kuch aisa chahiye jo wo nahi dete.
