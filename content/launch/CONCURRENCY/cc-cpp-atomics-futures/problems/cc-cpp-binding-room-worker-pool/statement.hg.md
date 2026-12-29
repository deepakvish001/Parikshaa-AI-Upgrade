**Class `Pool` likho**, worker threads ka pool jo ek queue se jobs lete hain:

- `explicit Pool(int w)` theek `w` worker threads start karta hai.
- `void post(function<void()> job)` job ko queue mein daalta hai aur turant lautta hai, uske chalne ka wait kiye bina.
- `~Pool()` workers ko **saari** post hui jobs poori karne deta hai, phir har worker ko join karta hai.

Niyam: khaali worker sabse purani waiting job leta hai. Jobs kabhi `post` call karne wale thread par nahi chalti. Alag workers ek saath jobs chala sakein. Har job ke liye naya thread mat banao.

Class ke aas paas ka program har round ki jobs post karta hai, pool destroy karta hai aur phir report deta hai.
