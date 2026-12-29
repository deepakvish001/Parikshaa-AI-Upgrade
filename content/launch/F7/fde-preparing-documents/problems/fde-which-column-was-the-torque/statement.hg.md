Ek mechanic ne pump company ki chat se poocha ki M10 screws kitne tight karne hain. Chat ko `| M10 | 49 | 8.8 |` mila aur usne jawab diya "8.8". Table beech se kaat di gayi thi, aur uski pehli row, `| screw | torque Nm | class |`, doosre part mein thi. Uske upar ki line bhi wahin thi: "Table 4: cover, TR-20".

**`cut_page(lines, size)` likho.** `lines` ek section ki lines hain. Jo line `|` se shuru hoti hai wo **row** hai. Jo rows ek ke baad ek aati hain, beech mein koi aur line nahi, wo ek **table** hain, aur uski pehli row columns ke naam batati hai. Agar pehli row se theek pehle ki line `Table ` se shuru hoti hai, to wo **caption** hai aur table ka hissa hai.

Lines ko upar se neeche parts mein daalo. Part ki lambai uski lines ke characters ki kul ginti hai, line ends nahi gine jaate. Wo `size` se zyada nahi ho sakti, sirf wahan jahan koi niyam kahe.

1. Table ke bahar ki **line** aakhri part mein jaati hai agar wahan aa jaaye, warna naya part shuru karti hai. Line kabhi nahi kaati jaati: agar wo `size` se lambi hai, tab bhi wo ek hi line hai, ek aise part mein jo zyada lamba hai.
2. **Table apne caption ke saath** aakhri part mein jaati hai agar wahan poori aa jaaye, warna naya part shuru karti hai.
3. Jo table caption ke saath `size` se lambi hai wo poori nahi reh sakti. Wo naya part shuru karti hai aur rows ke beech kaati jaati hai. **Har tukda caption se**, agar hai, **aur column names wali row se shuru hota hai**. Phir agli rows mein se jitni aa sakein, par kam se kam ek, chahe wo zyada lamba ho jaaye. Har tukda ek part hai.

Table ke baad agli lines aakhri part mein niyam 1 ya 2 se aage badhti hain. Parts ki list lautao, har part lines ki list.
