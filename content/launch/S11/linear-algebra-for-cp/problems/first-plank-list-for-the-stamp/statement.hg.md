`n` takhte number `1` se `n` hain, aur takhte `i` par mark `marks[i]` hai. Takhton ka aisa set chahiye jiske marks ka XOR theek `target` ho (khaali set ka XOR `0` hai). Aise har set ko uske takhta numbers ki badhte kram wali list likho. **Wo list nikaalo jo dictionary order me sabse pehle aati hai.** Koi set na chale to batao.

Dictionary order me pehle number milao, phir doosra, aur aise hi; jo list kisi doosri ki shuruaat hai wo usse pehle aati hai. Jaise `[1, 4, 9]` `[1, 5]` se pehle hai, aur `[1, 4]` `[1, 4, 9]` se pehle.

Function `firstPlankList(marks, target)` likho (Python aur C me: `first_plank_list`). Ye takhta numbers lautata hai; koi set na chale to akela value `-1` lautao.
