`n` vats aur `k` pigments hain, pigments `1` se `k` tak numbered; har vat ek number se likha jaata hai jiska bit `j-1` 1 hota hai agar vat me pigment `j` ho. **Vats ke well shaded groups gino, modulo `1000000007`.**

Ek ya zyada vats ka group **well shaded** hai agar 1 se `k` tak har pigment `j` ke liye:

- kam se kam ek chune hue vat me pigment `j` **ho**, aur
- kam se kam ek chune hue vat me pigment `j` **na ho**.

Kisi vat me koi pigment na bhi ho (saada paani), aur kai vats me same mixture ho sakta hai. Do groups alag hain agar wo vats ka alag set chunte hain, chahe mixtures ek jaise dikhein.

Function `countPicks(k, vats)` likho (Python aur C me: `count_picks`) jo ye ginti lautaye.
