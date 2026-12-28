Ek carpenter ki carving machine mein `d` motors hain. Har motor blade ko apni rail par khiskati hai, isliye blade ki jagah `d` numbers ki list hai, millimetres mein. Blade `start` se `end` tak jaata hai. **Step** $v = end - start$ hai, har motor $i$ ke liye ek number $v_i$.

Step ke size ko uska **norm** kehte hain, aur use naapne ke ek se zyada tareeke hain:

- **L1 norm**: doori, agar motors ek ke baad ek chalein.
- **L2 norm**: dono jagahon ke beech seedhi doori.
- **Max norm**: kisi ek motor ki sabse lambi khisak.

$$\|v\|_1 = \sum_{i=1}^{d} |v_i| \qquad \|v\|_2 = \sqrt{\sum_{i=1}^{d} v_i^2} \qquad \|v\|_{\text{max}} = \max_i |v_i|$$

Yahan $|v_i|$ bina sign ke $v_i$ ka size hai.

**`three_lengths(start, end)` likho.** Dono `d` lambai ke 1-D float arrays hain. Step ka L1 norm, L2 norm aur max norm isi kram mein return karo. Blade na hile to teeno 0 hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
