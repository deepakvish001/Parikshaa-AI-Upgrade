**`lots_to_send(rows, fields, notebook)` likho**: wo lots dhoondho jo pichhli raat ke baad naye ya badle hue hain, aur unke numbers return karo.

Cold storage ki purani machine har raat apna **poora** stock likh deti hai, par ye nahi batati ki lot kab badla. Mandi portal har bheje gaye lot ka paisa leta hai.

Function raat mein ek baar call hota hai.

- `rows` dicts ki list hai. Har ek mein `lot` hai; ek raat mein koi lot do baar nahi aata.
- `fields` un fields ke naam hain jo portal dikhata hai. **Sirf yahi gine jaate hain.** Baaki, jaise `printed_at`, har raat alag hote hain.
- `notebook` lot number se tumhare ek text ki dict hai, pehli raat se pehle khaali. Jo tum usme likhoge, agli raat wahi wapas milega. **Ek text mein zyada se zyada 64 characters** ho sakte hain, aur row isse lambi hoti hai.

Ek lot ki do rows same hain jab `fields` ki har field ki value same ho:

- Jo field hai hi nahi aur jo field `null` hai, dono same hain. `""` aur `null` same nahi hain.
- Row mein fields ke kram ka koi matlab nahi.
- Number `12` aur text `"12"` alag hain. Texts akshar akshar milaye jaate hain.

Jo lot aaj raat ki rows mein nahi hai wo nahi bheja jaata, aur uska text notebook mein rehta hai.

**Bhejne wale lot numbers return karo**, `rows` ke kram mein, aur `notebook` ko agli raat ke liye taaza kar do.
