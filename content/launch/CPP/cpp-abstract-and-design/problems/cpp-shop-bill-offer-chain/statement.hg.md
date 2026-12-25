Ek kirana dukaan offers chalati hai. Items ke numbers hain, har ek ka daam fix hai. Din mein offers jodte aur hataate rehte hain.

`Line {int item; long long qty;}` aur `price` (har item ka daam) likhe hue hain. **Abstract class `Rule`, rules `FreeUnit(item, k)`, `Percent(p)`, `Flat(m, f)` aur class `Till` likho.**

Rule `due` par kaam karta hai, yaani pehle wale rules ke baad bacha paisa. Wo zyada se zyada `due` ghatata hai.

- `FreeUnit`: **poore bill** par `item` ki har `k` units par ek unit ka daam ghat-ta hai.
- `Percent`: `due * p / 100` ghat-ta hai, neeche round karke.
- `Flat`: `due` kam se kam `m` ho to `f` ghat-ta hai.

`Till` mein:

- `int add(unique_ptr<Rule> r)`: rule ko baaki ke baad rakhta hai aur uska number deta hai, 1, 2, 3, ... Number dobara use nahi hote.
- `bool drop(int id)`: wo rule hataata hai; na ho to `false`.
- `long long checkout(const vector<Line>& bill)`: poore daam se shuru karke rules ko jude order mein lagata hai aur bacha paisa deta hai.
- `int used(int id)`: kitne bills par is rule ne 0 se zyada ghataya; rule na ho to `-1`.
