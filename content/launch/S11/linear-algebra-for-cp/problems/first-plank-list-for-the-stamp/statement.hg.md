Ek joinery me `n` takhte rack me rakhe hain, number `1` se `n`. Takhte `i` par mark `marks[i]` hai. Customer ko takhton ka aisa set chahiye jiske marks ka XOR theek `target` ho. Khaali set ka XOR `0` hai.

Kai set chal sakte hain, to joiner har set ko uske takhta numbers ki badhte kram wali list likhta hai, aur wo list chunta hai jo **dictionary order me sabse pehle** aati hai: pehle number milao, phir doosra, aur aise hi; jo list kisi doosri ki shuruaat hai wo usse pehle aati hai. Jaise `[1, 4, 9]` `[1, 5]` se pehle hai, aur `[1, 4]` `[1, 4, 9]` se pehle.

**Wo pehli list nikaalo.** Koi set na chale to batao.

Function `firstPlankList(marks, target)` likho (Python aur C me: `first_plank_list`). Ye takhta numbers lautata hai; koi set na chale to akela value `-1` lautao.
