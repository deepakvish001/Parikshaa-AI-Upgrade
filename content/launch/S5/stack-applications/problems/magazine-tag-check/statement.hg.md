Riya school magazine edit karti hai. Students apne pages ek seedhe tag format me bhejte hain: page ka ek hissa `<poem>` jaise **opening tag** se shuru hota hai aur usi naam ke **closing tag** `</poem>` par khatam hota hai. Hisse doosre hisson ke andar baith sakte hain, to `<sec> <poem> </poem> </sec>` ek section ke andar ek poem hai. Tag names chhote letters ke chhote shabd hain.

Page **sahi** hai jab har closing tag usi naam wale sabse naye abhi khule hisse ko band kare, aur end me koi hissa khula na bache. To `<a> <b> </b> </a>` sahi hai, par `<a> <b> </a> </b>` nahi: `</a>` tab aata hai jab `<b>` sabse naya khula hissa hai.

Riya ka checker page ke tags ko baayen se daayen padhta hai.

**Har page ke liye, agar wo sahi hai to `OK d` print karo, jahan `d` sabse gehri nesting hai (ek saath khule hisson ki sabse badi ginti). Warna `BAD i` print karo, jahan `i` us pehle closing tag ki position hai (1 se ginti) jo fit nahi hota. Agar har closing tag fit hota hai par end me kuch hisse abhi khule hain, to `BAD m+1` print karo, jahan `m` tags ki ginti hai.**

Closing tag tab fit nahi hota jab koi hissa khula nahi, ya jab sabse naye khule hisse ka naam alag hai.

Ek function `checkTags(tokens)` likho (Python aur C me: `check_tags`) jo ek page ka jawab lautaye.
