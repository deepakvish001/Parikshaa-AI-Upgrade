Dawa dukaanon ki ek chain item codes ko tay digits mein chhaapti hai, jaise `000417`. Ek dukaan ne item list spreadsheet mein kholi aur save kar di. Spreadsheet ne codes ko numbers samajh liya, isliye `000417` wapas `417` ya `417.0` ban kar aaya, aur billing counter ko kuch nahi milta.

Ek intern ne list theek karne ke liye `fix_code(cell, width)` likha. Ab zyada codes sahi hain. Par dukaan likhti hai: "`1200.0` ka `000012` ban gaya, jo doosri dawa hai. Aur hamara surgical item `OT-9` ab `00OT-9` hai."

**Bugs dhoondo aur `fix_code` theek karo.** Use ye karna hai:

1. Cell text hai ya number. Use text ki tarah lo, dono siron ke spaces hata kar.
2. Agar wo digits aur uske baad `.0` hai, to `.0` spreadsheet ne joda hai: use hatao.
3. Agar sirf digits bache hain, to aage zeros lagao jab tak `width` digits na ho jaayein. Jis code mein pehle se `width` ya zyada digits hain, wo waisa hi rahega.
4. Baaki har code, jaise `OT-9` ya glove size `GL-7.0`, step 1 ke baad waisa hi rahega.
