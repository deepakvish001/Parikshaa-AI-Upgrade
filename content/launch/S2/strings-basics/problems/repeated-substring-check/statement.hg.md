Tumhe small letters ke `t` words milte hain, jaise `abab`. Word ek chhote **block** ko baar-baar likhne se bana ho sakta hai: `abab` block `ab` 2 baar hai, aur `abcabcabc` block `abc` 3 baar. Har word ke liye aise sabse chhote block ki length nikaalo.

Length `n` ke word `s` ke liye ek block length `p` **chalti hai** jab:

- `p`, `n` ko divide karta hai (block poori ginti me fit hota hai), aur
- `s` apne pehle `p` characters ko baar-baar likhne se banta hai. Doosre shabdon me, `0` se `n − 1` tak har index `i` ke liye `s[i] == s[i % p]`.

`p = n` hamesha chalti hai: poora word ek block hai, ek baar buna hua.

Tumhe `t` designs milte hain. **Har ek ke liye wo sabse chhoti block length `p` print karo jo chalti hai.**

Function `smallestBlock(s)` likho. Ise word milta hai aur ye `p` lautata hai. Iske aas-paas ka program words padhta hai aur tumhara function jo lautaye wo print karta hai.

Jis word me koi chhota dohraata block nahi, jaise `abc`, uska jawab `n` hai. Ek hi letter ke dohraaye word, jaise `zzz`, ka jawab `1` hai.
