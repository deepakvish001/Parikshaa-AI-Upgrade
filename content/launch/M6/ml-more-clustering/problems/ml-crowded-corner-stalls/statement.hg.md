Har stall ko core, border ya noise label do, aur gino ki ek stall se failti khabar kitne sunte hain.

Stall ke **neighbours** wo saare stalls hain jo seedhi doori mein **zyada se zyada** `eps` par hain, wo khud bhi. Do stalls ek jagah par ho sakte hain.

- `C` (crowded): khud ko milakar kam se kam `need` neighbours;
- `B` (border): crowded nahi, par kam se kam ek neighbour hai;
- `N` (noise): dono nahi.

Khabar ek step mein **crowded** stall se uske saare neighbours tak jaati hai. Jo crowded nahi wo sun sakta hai par aage nahi bhejta. Shuruaat stall `start` (0 se) par.

**`read_stalls(points, eps, need, start)` likho.** `points` `(n, 2)` shape ka integer array hai. Stalls ke kram mein **`n` letters ki string**, **aur aakhir mein khabar sunne wale stalls ki ginti**, start samet, **return karo**. Start stall crowded na ho to khabar wahan se nikalti hi nahi, aur ye ginti 0. Inputs mat badalna.
