Ek festival ke liye garlands table par ek line mein rakhe hain. Table chhoti padne par saare garlands lambi table par jaate hain. Program mein ye line `vector<Garland>` hai, aur koi nahi chahta ki sirf table badalne par garland **copy** ho.

**Class `Garland` likho**, jo `new int[len]` se bane phoolon ke rangon ke array ka malik hai:
- `Garland(int len, int colour)` us rang ke `len` phool banata hai.
- Ye copy (constructor aur assignment) aur move (constructor aur assignment) ho sakta hai. Copy ke apne phool hote hain. Move phool bina copy kiye le leta hai.
- Har copy operation `++Tally::copies` karta hai; har move operation `++Tally::moves`.
- Jab `vector` lambi table par jaaye, to use garlands **move** karne chahiye, copy kabhi nahi.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`, aur destructor.

Class ke aas paas ka program likha hua hai. Wo shuru mein `2000` garlands ki jagah reserve karta hai.
