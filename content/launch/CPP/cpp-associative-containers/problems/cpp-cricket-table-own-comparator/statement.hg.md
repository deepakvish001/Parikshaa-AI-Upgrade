Colony ki cricket league din bhar points table dikhati hai. Team hai `struct Team { string name; int points; int rate; };`. Team `a` team `b` se **upar** hai agar uske points zyada hain; points barabar hon to bada `rate`; dono barabar hon to alphabetical order mein pehle aane wala naam.

**Do cheezein likho.**

1. `struct TableOrder`, ek comparator, taaki `set<Team, TableOrder>` teams ko table ke upar se neeche rakhe.
2. `class Table` jisme:
   - `void play(const string& name, int p, int r)`: team ke points mein `p` aur rate mein `r` jodo. Nayi team `0` aur `0` se shuru hoti hai.
   - `vector<string> top(int k) const`: pehli `k` teams ke naam (kam hon to sab).
   - `string bottom() const`: aakhri team ka naam.

Baaki program likha hua hai. Wo registration list ki teams ko apne `set<Team, TableOrder>` mein bhi daalta hai aur print karta hai.
