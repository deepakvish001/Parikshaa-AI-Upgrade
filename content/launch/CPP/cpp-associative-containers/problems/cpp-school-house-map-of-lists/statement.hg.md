Ek school sports day ke liye students ko houses mein baantta hai. Naya house kabhi bhi ban sakta hai, bas koi student usme join kare. Jis house mein **ek bhi student nahi, wo house hai hi nahi**.

**Class `Houses` likho** jisme chaar functions hon:

- `void join(const string& house, int roll)`: student `roll` `house` ki list ke end mein add hota hai.
- `vector<int> members(const string& house) const`: us house ke rolls, join karne ke order mein, ya khaali vector.
- `void leave(const string& house)`: us house mein sabse aakhir mein join karne wala student (jo abhi wahan hai) chala jaata hai. House na ho to kuch nahi hota.
- `vector<pair<string, int>> board() const`: har maujood house apne students ki ginti ke saath, naam ke alphabetical order mein.

Class ke aas paas ka program likha hua hai.
