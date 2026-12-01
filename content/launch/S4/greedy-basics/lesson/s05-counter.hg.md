Greedy tab tak dosh hai jab tak begunah saabit na ho. Proof likhne se pehle 2 minute use **todne** me lagao: ek chhota input dhoondho jahan uska jawab best nahi. Agar mil gaya, to tumne ek galat idea ko code karne ka ek ghanta bacha liya. Agar poori koshish ke baad bhi na mile, to tum ye bhi seekhte ho ki rule kyun kaam karta hai, aur wahi exchange argument ki shuruaat hai.

**Kaise dhoondho.** Socho ki rule ko sabse zyada kya pasand hai, aur aisa input banao jahan wo pasandida choice 2 behtar choices ko rok de.

- **Earliest start** ko jaldi shuru hone wali talk pasand hai. Use bahut lamba bana do: `[0,10] [1,2] [3,4]`. Rule `[0,10]` leta hai aur kuch aur fit nahi hota, to use 1 milta hai. Best 2 hai: `[1,2]` aur `[3,4]`.
- **Shortest** ko chhoti talk pasand hai. Use 2 lambi talks ke beech ke gap par rakho: `[0,5] [4,7] [6,11]`. Rule `[4,7]` leta hai, jo dono se clash karti hai, to use 1 milta hai. Best 2 hai: `[0,5]` aur `[6,11]`.
- **Fewest clashes** ko todna mushkil hai, aur ye khud ek sabak hai. Tumhe 11 talks chahiye: ek row `[1,3] [3,5] [5,7] [7,9]`, beech me 1 talk `[4,6]`, aur `[2,4]` aur `[6,8]` me se har ek ki 3 copies. Beech wali talk ke sirf 2 clashes hain, to rule use pehle leta hai, aur wo `[3,5]` aur `[5,7]` ko khatam kar deti hai. Ant me use 3 milti hain, jabki row 4 deti hai.

**Phir computer ko dhoondhne do.** Ek brute force likho jo n 7 tak ke liye saare 2^n subsets try kare, hazaaron random chhote inputs par greedy aur brute force chalao, aur sabse chhota input print karo jahan dono alag hon. Hal kiya udaharan 3 ye 3000 random cases par saare 4 rules ke liye karta hai:

| rule | kitne me galat | mila sabse chhota case |
|---|---|---|
| earliest start | 3000 me 361 | `[8,12] [11,14] [8,10]` |
| shortest | 3000 me 65 | `[7,11] [4,8] [10,14]` |
| fewest clashes | 3000 me 0 | koi nahi |
| earliest finish | 3000 me 0 | koi nahi |

2 baatein saamne aati hain. Pehli, sabse chhote cases **ties** par tike hain: `[7,11] [4,8] [10,14]` me saari 3 talks 4 lambi hain, aur rule tie ko pehli lekar todta hai, `[7,11]`, jo dono se clash karti hai. Ties ko hamesha jaan-boojh kar test karo. Doosri, random test ne fewest clashes ko kabhi nahi pakda, phir bhi rule galat hai. **Jo stress test kuch na dhoondhe wo proof nahi hai.** Wo sirf itna kehta hai ki counter-examples, agar hain, to kam ya bade hain. Dono tools use karo: rule ki kamzor jagah par nishana lagaye haath se bane cases, aur brute force ke khilaaf random test.

**Aadat, 1 line me:** jo bhi greedy socho, code likhne se pehle 1 input likho jo use tod sakta ho, aur use check karo.
