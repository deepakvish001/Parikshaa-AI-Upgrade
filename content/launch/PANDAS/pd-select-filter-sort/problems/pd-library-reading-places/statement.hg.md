Library mein reading contest hua. Table `readers` mein ek column `pages` hai, aur rows usi order mein hain jis order mein readers ne naam likhaya. Zyada pages matlab behtar.

Har certificate par chaar numbers chahiye:

- `place`: 1 plus un readers ki ginti jinhone **zyada** pages padhe.
- `shelf`: sabse zyada page count ke liye 1, agle alag page count ke liye 2, aur aise hi, beech mein gap nahi.
- `share`: zyada se kam pages ki list mein readers positions 1, 2, 3, ... par hote hain. Barabar readers ko unki positions ka average milta hai.
- `token`: sabke liye alag number. Zyada pages ko chhota token; barabar pages mein jisne pehle naam likhaya usko chhota token.

**`certificate_numbers(readers)` likho.** Columns `place`, `shelf`, `share` aur `token` wala DataFrame return karo, har reader ki ek row, usi order mein.
