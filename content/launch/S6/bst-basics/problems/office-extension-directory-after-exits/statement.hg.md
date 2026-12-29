Ek search tree se numbers ek-ek karke neeche wale rules se hatte hain. **Bache hue numbers top-first order me print karo**: pehle number, phir uske left ka sab, phir right ka sab.

Tree me phone extension numbers hain, saare alag, chhote **left** me aur bade **right** me. Jaane wale ka number aise hatta hai:

- Uske neeche kuch na ho to uski jagah khaali ho jaati hai.
- Neeche ek hi taraf ho to us taraf ka top uski jagah aa jaata hai.
- Dono taraf ho to do candidates hain: **left taraf ka sabse bada number** aur **right taraf ka sabse chhota**. Jo jaane wale number ke **value me zyada paas** ho wo uski jagah leta hai; dono barabar paas hon to chhota lo. Phir candidate ki purani jagah inhi rules se hatti hai.

Jo number tree me nahi hai wo kuch nahi badalta.

`removeStaff(n, val, left, right, leavers)` likho (Python aur C me: `remove_staff`) jo ye list lautaye.
