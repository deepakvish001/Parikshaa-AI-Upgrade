Function template `printRow(ostream& out, const string& sep, const Ts&... items)` likho, jo kitne bhi items ki row print kare.

- Saare items order mein `out` mein likho, padosiyon ke beech `sep` (pehle se pehle ya aakhri ke baad nahi).
- Phir ek newline `'\n'`. Item na ho to sirf newline.
- Kitne items likhe, wo `int` mein lautaao.

Items koi bhi types ho sakte hain jinhe `<<` print kar sake.

Program rows padhta hai, alag types ki lists se tumhara template call karta hai, aur har row pehle string stream mein jama karke print karta hai.
