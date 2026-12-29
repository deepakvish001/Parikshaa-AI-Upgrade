Manual ke ek section ki lines ko zyada se zyada `size` characters ke parts mein kaato, aise ki table ke har tukde mein uska caption aur column names hon.

M10 screws kitne tight karne hain, ye poochne par chat ko `| M10 | 49 | 8.8 |` mila aur jawab aaya "8.8". Pehli row, `| screw | torque Nm | class |`, aur uske upar "Table 4: cover, TR-20" doosre part mein the.

**`cut_page(lines, size)` likho.** `lines` ek section ki lines hain.

- Jo line `|` se shuru hoti hai wo **row** hai. Theek ek ke baad ek aane wali rows ek **table** hain; pehli row columns ke naam batati hai.
- Agar pehli row se theek pehle ki line `Table ` se shuru hoti hai, to wo table ka **caption** hai aur uska hissa hai.
- Part ki lambai uski lines ke characters ki ginti hai, line ends ke bina. Wo `size` se zyada sirf wahan hoti hai jahan koi niyam kahe.

Upar se neeche:

1. Table ke bahar ki **line** aakhri part mein jaati hai agar wahan aa jaaye, warna naya part shuru karti hai. Line kabhi nahi kaati jaati, chahe `size` se lambi ho.
2. **Table apne caption ke saath** aakhri part mein jaati hai agar wahan poori aa jaaye, warna naya part shuru karti hai.
3. Agar table aur caption milkar `size` se lambe hain, to wo naya part shuru karte hain aur rows ke beech kaate jaate hain. **Har tukda caption se**, agar hai, **aur column names wali row se shuru hota hai**. Phir agli rows mein se jitni aa sakein, par kam se kam ek, chahe wo zyada lamba ho jaaye. Har tukda ek part hai.

Table ke baad ki lines aakhri part mein aage badhti hain.

**Parts ki list return karo**, har part lines ki list.
