C++ me `stack` aur `queue` **container adaptors** hain: patle wrappers jo apna data kisi doosre container me rakhte hain, default me `deque` me, aur sirf allowed operations dikhate hain.

| Kaam | `stack<T>` | `queue<T>` | `deque<T>` |
|---|---|---|---|
| jodna | `push(x)` (top par) | `push(x)` (back par) | `push_back(x)`, `push_front(x)` |
| agla padhna | `top()` | `front()`, `back()` | `front()`, `back()`, `d[i]` |
| hatana | `pop()` | `pop()` (front se) | `pop_back()`, `pop_front()` |

Har row O(1) hai; `size()` aur `empty()` bhi. Deque ke beech me insert O(n) hai.

2 niyam lagbhag sabko pakadte hain:

- `pop()` **kuch nahi** lautata (`void`). Pehle `top()` ya `front()` padho, phir `pop()`.
- Khaali container par `top()`, `front()` ya `pop()` **undefined behaviour** hai: koi exception nahi, aksar galat jawab. Pehle `empty()` check karo.

`stack<int, vector<int>>` bhi chalta hai, par `queue` ko `pop_front` chahiye, to `vector` nahi.

**Hal kiya udaharan 1: ek hi input par stack, queue aur deque.** 10, 20, 30 ek stack aur ek queue me jaate hain: stack unhe ulta pop karta hai, queue kram me. Deque ko back par 10 aur 20 aur front par 5 milta hai, to usme 5 10 20 hai; har sire se 1 pop ke baad sirf 10 bachta hai. Aakhri line padhne se pehle `empty()` check karti hai.
