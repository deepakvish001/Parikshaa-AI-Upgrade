Ek underground network me `n` joints aur `n - 1` cables hain, jinhe input ke kram me `1` se `n - 1` number mila hai. Joint `i` `load[i]` units kheenchta hai, aur `pump[i]` `1` hai agar wahan pump room hai, warna `0`.

Theek ek cable hataayi jayegi jisse do alag network banenge. Cut **tabhi allowed hai jab dono network me kam se kam ek pump room ho**. Allowed cuts me **dono networks ke total load ka farak jitna ho sake chhota rakho**.

**Kaunsi cable kaatni hai aur wo farak batao.** Agar kai cables se same sabse chhota farak aaye, to sabse chhota cable number lo. Agar koi cut allowed nahi, to jawab `-1` hai.

Function `bestCut(n, load, pump, u, v)` likho (Python aur C me: `best_cut`) jo cable number aur farak lautaye.
