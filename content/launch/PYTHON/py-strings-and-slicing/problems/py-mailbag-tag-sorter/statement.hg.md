Har mailbag tag par label lagao. Tag **urgent** hai jab wo kisi urgent prefix se **shuru** hota hai. Wo **fragile** hai jab wo kisi fragile suffix par **khatam** hota hai. Capital aur small letters alag hain.

**Function `sort_tags(tags, prefixes, suffixes)` likho.** `tags`, `prefixes` aur `suffixes` strings ki lists hain. Har tag ke liye, usi order me, ek word wali **list return karo**: urgent aur fragile dono ho to `BOTH`, sirf urgent ho to `URGENT`, sirf fragile ho to `FRAGILE`, warna `PLAIN`. Dono lists me se koi bhi khaali ho sakti hai, tab usse kuch match nahi hota.
