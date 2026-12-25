Tile wale floor par `n` pillars ki ek row hai. Unki heights kisi kram me `1, 2, ..., n` hain, har height ek baar.

Ek surveyor har pillar par gaya, par pillar `i` ke liye usne uski apni height note nahi ki. Usne `b_i` note kiya: uske **padosiyon me se unche** wale ki height, yani pillars `i-1` aur `i+1` me se. Pehle aur aakhri pillar ka ek hi padosi hai, to wahan usi padosi ki height likhi.

**Aisi heights ki row batao jisse theek yahi notes banein, ya batao ki aisi koi row nahi hai.** Koi bhi sahi row chalegi.

Function `restoreHeights(b)` likho (Python aur C me: `restore_heights`) jo baayein se daayein heights lautaye, ya notes galat hon to empty list (C me: `NULL`).
