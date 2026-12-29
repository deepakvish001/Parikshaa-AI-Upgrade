Page me tags hain: **opening tag** jaise `<poem>` aur usi naam ka **closing tag** `</poem>`. Parts ke andar parts ho sakte hain, jaise `<sec> <poem> </poem> </sec>` section ke andar ek poem hai. Page **sahi** hai jab har closing tag sabse naye khule part ko usi naam se band kare, aur ant me kuch khula na rahe: `<a> <b> </b> </a>` sahi hai, `<a> <b> </a> </b>` nahi.

**Har page sahi ho to `OK d` print karo, jahan `d` sabse gehri nesting hai (ek saath sabse zyada khule parts). Warna `BAD i`, jahan `i` pehle fit na hone wale closing tag ki position (1 se) hai. Har closing tag fit ho par ant me parts khule hon to `BAD m+1`, jahan `m` tags ki ginti hai.**

Closing tag fit nahi hota jab koi part khula na ho, ya sabse naye khule part ka naam alag ho.

`checkTags(tokens)` function likho (Python aur C me: `check_tags`) jo ek page ka jawab lautaaye.
