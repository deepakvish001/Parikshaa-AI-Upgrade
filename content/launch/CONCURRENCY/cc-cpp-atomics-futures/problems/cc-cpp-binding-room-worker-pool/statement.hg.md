Library ke binding room mein `w` workers hain. Repair ke liye books jobs ban kar aati hain. **Workers wahi rehte hain, ek hi queue se job lete hain, aur room band hone par har accept ki hui job poori karte hain.**

**Class `Pool` likho**:

- `explicit Pool(int w)` theek `w` worker threads start karta hai.
- `void post(function<void()> job)` job ko queue mein daalta hai aur turant lautta hai, uske chalne ka wait kiye bina.
- `~Pool()` workers ko **saari** post hui jobs poori karne deta hai, phir har worker ko join karta hai.

Niyam: khaali worker sabse purani waiting job leta hai. Jobs kabhi `post` call karne wale thread par nahi chalti. Alag workers ek saath jobs chala sakein. Har job ke liye naya thread mat banao.

Class ke aas paas ka program har round ki jobs post karta hai, pool destroy karta hai aur phir report deta hai.
