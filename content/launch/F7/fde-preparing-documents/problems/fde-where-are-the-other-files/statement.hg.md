Folder ki har file ke liye tay karo ki search use leti hai ya nahi, aur nahi to **ek** reason do.

Ek pump company ne nayi search ke liye 400 files bheji. Search mein 310 dikhti hain, aur baaki kahan hain, koi bata nahi paaya.

**`take_in(files, languages)` likho.** `languages` wo hain jo search bolti hai. `files` folder hai, apne kram mein, har file ek dict:

- `name` (sab alag), `model`, `lang`, `status`, `pages`;
- `rev`: poora number, bada matlab naya;
- `letters`: usme text ke kitne letters mile;
- `sum`: jin files ka text barabar hai unka barabar.

Jo **pehla** niyam baithta hai wahi reason deta hai:

1. `draft`: uska `status` `"final"` nahi hai.
2. `language`: uska `lang` `languages` mein nahi hai.
3. `scan`: usme har page ke hisaab se 50 se kam letters hain, yaani wo sirf kaagaz ki photo hai.
4. `old`: jo files niyam 1 se 3 ke baad bachti hain, unme kisi ka `model` aur `lang` yahi hai aur `rev` bada hai.
5. `copy`: folder mein usse pehle ki kisi li gayi file ka `model`, `lang` aur `sum` yahi hai.

Baaki har file li jaati hai. **Ek dict return karo**, dono lists folder ke kram mein:

- `take`: li gayi files ke naam;
- `left`: baaki har file ke liye `[name, reason, instead]`. `instead` wo file hai jo uski jagah padhni hai: `old` ke liye sabse bade `rev` wali (kai hon to folder mein pehli), `copy` ke liye barabar text wali li gayi file, warna `null`.
