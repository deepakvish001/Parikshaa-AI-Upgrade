File tree ki **`Node`, `File` aur `Folder` classes likho**. Cheezein move ho sakti hain, aur koi folder kabhi apne hi andar nahi pahunchta.

`Node` tree ki har cheez ki base class hai. `Node(name)` shuru mein kisi folder mein nahi hota.

- `name()`: uska naam, jo kabhi nahi badalta.
- `size()`: abhi uska size KB mein. Har kism ka node ye khud batata hai.
- `path()`: sabse bahar wale folder se is node tak ke naam, `/` se jude hue. Kisi folder mein na ho to sirf naam.
- `moveTo(folder)` node ko uske folder se nikaalta hai, `folder` mein sabse aakhir mein rakhta hai, aur `"ok"` deta hai. Move hone wale folder ke andar jo hai wo saath jaata hai. In cases mein **kuch bhi nahi** badalta, isi kram mein dekho:
  1. `folder` wahi node hai, ya uske andar kahin hai: `"loop"` deta hai.
  2. Node pehle se seedha `folder` mein hai: `"ok"` deta hai, aur node apni jagah par rehta hai.
  3. `folder` mein usi naam ka node pehle se hai: `"taken"` deta hai.

`File(name, kb)` fixed size ka node hai. `Folder(name)` aisa node hai jiska size uske andar ki har cheez ka hai, kitni bhi gehrai par; uska `names()` bhi hai, seedhe uske andar ke naamon ki list, kram mein. Caller us list ko badal sakta hai, aur folder ko pata nahi chalna chahiye.

Program tumhare `Node` se apni class `LogFile` banata hai. Uska apna `size()` hai, jo kabhi bhi badh sakta hai.

Python mein method ka naam `move_to` hai. C++ mein saare nodes program ke hain: plain pointers rakho aur unhe kabhi delete mat karo.
