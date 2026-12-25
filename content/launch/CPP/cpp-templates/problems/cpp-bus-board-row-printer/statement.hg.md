Bus stand ka board rows dikhata hai. Ek row mein route ka naam, bus number, gate letter, distance ho sakta hai, ya kuch bhi nahi. Hisson ke beech ka separator har row mein badalta hai.

**Function template `printRow(ostream& out, const string& sep, const Ts&... items)` likho.** Ye saare items ko order mein `out` mein likhta hai, do padosiyon ke beech `sep` ke saath (pehle se pehle nahi aur aakhri ke baad nahi), aur phir ek newline `'\n'`. Koi item na ho to sirf newline likhta hai. Ye `int` mein lautata hai ki kitne items likhe. Items kisi bhi aise type ke ho sakte hain jise `<<` print kar sake.

Iske aas paas ka program rows padhta hai, tumhare template ko alag alag types ki lists se call karta hai, aur print karne se pehle har row ko string stream mein jama karta hai.
