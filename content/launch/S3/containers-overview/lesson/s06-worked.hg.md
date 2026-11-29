Hal kiye udaharan 1, 2 aur 3 sequence containers, pairs aur iterators wale sections me hain. Ye raha 4th, jahan line ke dono sire maayne rakhte hain.

**Hal kiya udaharan 4: aakhri 3 readings ki window, aur palindrome test.**

- **Window.** Readings 4, 8, 15, 16, 23, 42 baari-baari aati hain. Har nayi reading peeche jaati hai. Jab window me 3 se zyada hon, to sabse purani aage se nikalti hai, aur uski value chalte sum se ghata di jaati hai. Har kadam O(1) hai, to n readings ka kharch O(n) hai. `vector` ke saath aage se hatana har item ko khiskaata: har kadam O(n).
- **Palindrome.** Ek word ke letters deque me daalo aur aage wale ki peeche wale se tulna karo. Mel khaayein to dono hatao aur aage badho. "level" paas hota hai; "deque" turant fail hota hai, kyunki d aur e alag hain.

| Kadam | C++ `deque` | Java `ArrayDeque` |
|---|---|---|
| peeche jodo | `push_back(x)` | `addLast(x)` |
| aage / peeche dekho | `front()`, `back()` | `peekFirst()`, `peekLast()` |
| aage / peeche se hatao | `pop_front()`, `pop_back()` | `pollFirst()`, `pollLast()` |
| khaali? | `empty()` | `isEmpty()` |

> **Note:** Java me letters `Character` ki tarah boxed hain, to test `equals` use karta hai, `==` nahi. C++ me khaali deque par `front()` undefined behaviour hai; Java me `peekFirst()` `null` lautata hai. Pehle khaali hone ki jaanch karo.
