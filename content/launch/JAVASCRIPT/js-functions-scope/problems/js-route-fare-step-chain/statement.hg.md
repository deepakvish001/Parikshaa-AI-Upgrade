Bus depot ticket ka daam apne rules ek ke baad ek lagakar nikalta hai. Har rule ek price leta hai aur nayi price deta hai.

**Do functions likho.**
- `makeRule(kind, x)` ek price `p` wala function return karta hai. `add` ke liye wo `p + x` deta hai. `atmost` ke liye `p` aur `x` mein se chhota. `atleast` ke liye `p` aur `x` mein se bada. `round` ke liye `x` ka sabse chhota multiple jo `p` se kam na ho.
- `chain(rules)` aise functions ka array leta hai aur price ka **ek** function return karta hai. Wo function rules ko pehle se aakhri tak lagata hai, har ek ko pichhle ke result par. Khali array par wo price bina badle return karta hai.

Program rules ek baar banata hai. Har sawaal ke liye wo unke ek slice par `chain` call karta hai, aakhir mein apna ek counting function bhi jod sakta hai, aur price aur count print karta hai.
