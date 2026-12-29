Tumhara program start hote waqt apni settings print karta hai, aur kuch fail ho to wo address print karta hai jise call kar raha tha. Karaikudi ke hospital mein Sister Rosamma ne wahi kiya jo ek achha customer karta hai: screen ki photo li aur madad ke liye gyarah logon ko bhej di. Patients ke database ka password usme do baar tha: ek baar setting ki tarah, aur ek baar address ke andar.

Ab se har line print hone se pehle tumhare function se guzarti hai.

**`hide_secrets(settings, lines)` likho.** `settings` naam se text ka dict hai, `lines` texts ki list hai. Setting tab **secret** hai jab uska naam `_password`, `_secret`, `_token` ya `_key` par khatam ho. Secret ki value line mein do roop mein ho sakti hai:

- bilkul jaisi hai;
- jaisi web address ke andar likhi jaati hai: `urllib.parse.quote(value, safe="")`, jo `gate@7` ko `gate%407` banata hai.

Har line mein wo har letter **mark** karo jo aisi jagah ka hissa hai jahan kisi bhi secret ka inme se koi roop khada hai, tab bhi jab aisi jagahein ek doosre par chadhti hon. Phir marked letters ka har bina toota silsila ek `***` ban jaata hai, chahe kitna bhi lamba ho. Baaki sab waisa hi rehta hai, settings ke naam bhi.

Jis secret ki value khaali text hai wo kahin nahi khada: uske liye kuch mark nahi hota. Capital aur chhote letters alag letters hain. Lines ki nayi list usi order mein return karo.
