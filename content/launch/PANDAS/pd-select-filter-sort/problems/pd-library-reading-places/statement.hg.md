Padhe gaye pages se har reader ko chaar alag ranks do. Zyada pages matlab behtar.

**`certificate_numbers(readers)` likho.** `readers` me ek column `pages` hai, aur rows usi order me hain jis order me readers ne naam likhaya.

Chaar numbers:

- `place`: 1 plus un readers ki ginti jinhone **zyada** pages padhe.
- `shelf`: sabse zyada page count ke liye 1, agle alag page count ke liye 2, aur aise hi, beech me gap nahi.
- `share`: zyada se kam pages ki list me readers positions 1, 2, 3, ... par hote hain. Barabar readers ko unki positions ka average milta hai.
- `token`: sabke liye alag number. Zyada pages ko chhota token; barabar pages me jisne pehle naam likhaya usko chhota token.

**Columns `place`, `shelf`, `share` aur `token` wala DataFrame return karo**, har reader ki ek row, usi order me.
