Ek linked list me `n` yatriyon ke token numbers hain. **Ise `k` lagaatar hisson me kaato, har bus ke liye ek, aur har bus ke yatri print karo.**

- bus 1 ko pehla hissa, bus 2 ko agla, aur aage isi tarah;
- kisi bhi do buses ke size me **zyada se zyada 1** ka fark;
- extra yatri **pehli** buses ko milte hain, yaani chhote hisse ke baad kabhi bada hissa nahi aata;
- yatri se zyada buses hon to aakhir ki kuch buses **khaali** rehti hain.

Jaise 7 yatri 3 buses me: 7 = 3 · 2 + 1, isliye sizes 3, 2, 2.

`splitIntoBuses(head, k)` function likho (Python aur C me: `split_into_buses`) jo list ko kaate aur hisson ke `k` heads lautaaye. Kaam list par hi karo: use chalo aur links kaato.
