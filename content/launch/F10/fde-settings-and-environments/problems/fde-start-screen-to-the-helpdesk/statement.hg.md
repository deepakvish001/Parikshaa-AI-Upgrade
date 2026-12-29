Program jo bhi line print karta hai, usme secret settings ki values chhupao.

Tumhara program start hote waqt settings print karta hai, aur kuch fail ho to wo address jise call kar raha tha. Ek nurse ne madad ke liye us screen ki photo gyarah logon ko bhej di, aur database ka password usme do baar tha: setting ki tarah aur address ke andar.

**`hide_secrets(settings, lines)` likho.** `settings` naam se text ka dict hai, `lines` texts ki list hai. Setting tab **secret** hai jab uska naam `_password`, `_secret`, `_token` ya `_key` par khatam ho. Uski value line mein do roop mein ho sakti hai:

- bilkul jaisi hai;
- jaisi web address ke andar likhi jaati hai: `urllib.parse.quote(value, safe="")`, jo `gate@7` ko `gate%407` banata hai.

Har line ke liye:

1. Har wo letter **mark** karo jo aisi jagah ka hissa hai jahan kisi bhi secret ka inme se koi roop khada hai, tab bhi jab aisi jagahein ek doosre par chadhti hon.
2. Marked letters ke har bina toote silsile ko ek `***` banao, chahe kitna bhi lamba ho.
3. Baaki sab waisa hi chhodo, settings ke naam bhi.

Jis secret ki value khaali text hai, uske liye kuch mark nahi hota. Capital aur chhote letters alag letters hain.

**Lines ki nayi list usi order mein return karo.**
