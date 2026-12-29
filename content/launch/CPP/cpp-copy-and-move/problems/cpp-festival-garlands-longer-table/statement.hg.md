Array wali aisi class banao jisse badhta `vector` objects ko move kare, copy kabhi nahi. Program mein festival ke garlands `vector<Garland>` mein hain.

**Class `Garland` likho**, jo `new int[len]` se bane phoolon ke rangon ke array ka malik hai:
- `Garland(int len, int colour)` us rang ke `len` phool banata hai.
- Ye copy (constructor aur assignment) aur move (constructor aur assignment) ho sakta hai. Copy ke apne phool hote hain. Move phool bina copy kiye le leta hai.
- Har copy operation `++Tally::copies` karta hai; har move operation `++Tally::moves`.
- Jab `vector` lambi table par jaaye, to use garlands **move** karne chahiye, copy kabhi nahi.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`, aur destructor.

Class ke aas paas ka program likha hua hai. Wo shuru mein `2000` garlands ki jagah reserve karta hai.
