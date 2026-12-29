Mr. Raghavan ek pump company mein service ke head hain. Unhone nayi search ke liye 400 files ka folder bheja. Search mein 310 dikhti hain. "Baaki 90 kahan hain?" Koi bata nahi paaya, aur unka poori cheez se bharosa uth gaya.

Ab se folder ki har file ya to li jaati hai, ya **ek** reason ke saath list mein hai.

**`take_in(files, languages)` likho.** `files` folder hai, apne kram mein. Har file ek dict hai: `name` (sab alag), `model`, `lang`, `rev` (poora number, bada matlab naya), `status`, `pages`, `letters` (usme text ke kitne letters mile) aur `sum` (jin files ka text barabar hai unka barabar). `languages` wo languages hain jo search bolti hai.

Har file ke liye jo **pehla** niyam baithta hai wahi reason deta hai:

1. `draft`: uska `status` `"final"` nahi hai.
2. `language`: uska `lang` `languages` mein nahi hai.
3. `scan`: usme har page ke hisaab se 50 se kam letters hain. Ye kaagaz ki photo hai, search karne ko kuch nahi hai.
4. `old`: jo files niyam 1 se 3 ke baad bachti hain, unme kisi ka `model` aur `lang` yahi hai aur `rev` bada hai.
5. `copy`: folder mein usse pehle ki kisi file ka `model`, `lang` aur `sum` yahi hai, aur wo li gayi hai.

Baaki har file li jaati hai. Ek dict lautao jisme

- `take`: li gayi files ke naam, folder ke kram mein;
- `left`: baaki har file ke liye `[name, reason, instead]`, folder ke kram mein. `instead` wo file hai jo uski jagah padhni hai: `old` ke liye sabse bade `rev` wali (kai hon to folder mein pehli), `copy` ke liye barabar text wali li gayi file, warna `null`.
