**Task: 2 darwaazon wali line.** Ek counter line logon ko dono siron par judne ya nikalne deti hai. q operations process karo (1 ≤ q ≤ 2 · 10^5): `push_front x`, `push_back x` (−10^9 ≤ x ≤ 10^9), `pop_front`, `pop_back`, `front`, `back` aur `size`. Pop jo value hatata hai use print karta hai. `front` aur `back` value bina hataye print karte hain. `size` ginti print karta hai. Line khaali ho to har pop, `front` aur `back` `empty` print karta hai.

push_back 5, push_back 7, push_front 3, front, back, pop_front, size, pop_back, front ke liye output 3, 7, 3, 2, 7, 5 hai.

Har operation O(1) hona chahiye, to `deque` (C++) ya `ArrayDeque` (Java) lo. `insert(v.begin(), x)` wala `vector` worst case me O(q²) hai. Starter operations padhta hai par abhi kuch nahi karta.

Jaal: C++ me khaali deque par `front()` ya `pop_front()` undefined behaviour hai, to pehle `empty()` check karo. Java me khaali deque par `pollFirst()` `null` lautata hai, jo null shabd print kar dega. Saara output 1 `StringBuilder` me banao.
