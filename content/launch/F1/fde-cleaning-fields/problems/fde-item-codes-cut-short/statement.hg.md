**Bugs dhoondo aur `fix_code(cell, width)` theek karo,** jo item code ke khoye hue zeros wapas lagata hai.

Dawa dukaanon ki ek chain item codes ko tay digits mein chhaapti hai. Spreadsheet ne unhe numbers samajh liya, isliye `000417` wapas `417` ya `417.0` ban kar aaya. Function zyada codes theek karta hai, par dukaan likhti hai: "`1200.0` ka `000012` ban gaya, jo doosri dawa hai. Aur `OT-9` ka `00OT-9` ban gaya."

Use ye karna hai:

1. Cell text hai ya number. Use text ki tarah lo, dono siron ke spaces hata kar.
2. Wo digits aur uske baad `.0` ho, to `.0` hatao.
3. Sirf digits bache hon, to aage zeros lagao jab tak `width` digits na ho jaayein. `width` ya zyada digits wala code waisa hi rahega.
4. Baaki har code, jaise `OT-9` ya `GL-7.0`, step 1 ke baad waisa hi rahega.

**Code ko text mein return karo.**
