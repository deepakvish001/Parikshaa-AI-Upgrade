Chain ke sabse purane storage mein pichhli sadi ki machine hai. Har raat wo apna **poora** stock likh deti hai, aur usme kahin nahi likha ki lot kab badla. Mandi portal har bheje gaye lot ka paisa leta hai, isliye bill bharne wale Joseph sirf naye ya badle hue lots bhejna chahte hain.

Tumhare paas ek chhoti notebook hai. Usme har lot ke liye ek text hota hai, aur **ek text mein zyada se zyada 64 characters** ho sakte hain. Stock ki ek row isse lambi hoti hai.

**`lots_to_send(rows, fields, notebook)` likho.** Ye raat mein ek baar call hota hai. Bhejne wale lot numbers return karo, `rows` ke kram mein, aur `notebook` ko agli raat ke liye taaza kar do.

- `rows` dicts ki list hai. Har ek mein `lot` hai; ek raat mein koi lot do baar nahi aata.
- `fields` un fields ke naam hain jo portal dikhata hai. **Sirf yahi gine jaate hain.** Baaki fields, jaise `printed_at`, har raat alag hote hain aur unka koi matlab nahi.
- `notebook` lot number se tumhare text ki dict hai, pehli raat se pehle khaali. Jo tum usme likhoge, agli raat wahi wapas milega.

Ek lot ki do rows same hain jab `fields` ki har field ki value same ho:

- Jo field hai hi nahi aur jo field `null` hai, dono same hain. `""` aur `null` same nahi hain.
- Machine row ki fields kisi bhi kram mein likhti hai. Kram ka koi matlab nahi.
- Number `12` aur text `"12"` alag values hain. Texts akshar akshar milaye jaate hain.

Jo lot aaj raat ki rows mein nahi hai wo nahi bheja jaata, aur uska text notebook mein waisa hi rehta hai.
