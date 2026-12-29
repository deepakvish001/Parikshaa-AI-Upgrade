Joints ke binary tree ke inorder aur postorder logs se har joint ke part ka pehla aur aakhri joint batao.

- Har joint se zyada se zyada ek pipe **left** joint tak aur ek **right** joint tak jaata hai. Joints `1` se `n` hain.
- Joint ka **part** wo joint aur uske through paani paane wale saare joints hain.
- **Walking log** left side ke saare joints, phir joint, phir right side ke likhta hai.
- **Repair log** left side ke saare, phir right side ke saare, phir joint likhta hai.

**Har joint ke liye walking log me uske part ka pehla aur aakhri joint batao.**

Function `jointEnds(walking, repair)` likho (Python aur C me: `joint_ends`) jo joints `1..n` ke liye ye do numbers lautaye.
