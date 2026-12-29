Sorted requests ko servers me aise baanto ki shared shuruaat (prefix) ek baar padhi jaaye aur sabse slow server jaldi se jaldi khatam kare.

`n` requests hain, har ek token numbers ki list. Pehle unhe **dictionary order** me lagao: pehle tokens numbers ki tarah compare karo, tie par doosre, aur aage; jo list doosri ki shuruaat hai wo usse pehle aati hai. Phir sorted row ko `s` lagaataar hisson me kaato: server 0 pehla hissa leta hai, server 1 agla, server `s − 1` tak. **Servers ye order rakhte hain**, speeds kuch bhi hon. Hissa **khaali** ho sakta hai. Har request theek ek hisse me hai.

Server kuch padhe bina shuru karta hai. Uska **work** uske hisse ki requests ki alag non-empty shuruaaton ki ginti hai: kai requests ki share hui shuruaat ek baar padhi jaati hai. Requests `5 1 2` aur `5 1 3` ki shuruaatein `5`, `5 1`, `5 1 2` aur `5 1 3` hain, to work 4. Do servers ko shuruaat `5` chahiye to dono padhte hain. Khaali hisse ka work 0.

Server j ek second me `speeds[j]` tokens padhta hai, to wo itne time me khatam hota hai

$$\text{time}_j = \frac{\text{work}_j}{\text{speeds}_j}$$

**`least_time(requests, speeds)` likho.** `requests` whole numbers ki lists ki list hai, kisi bhi order me, barabar requests bhi ho sakti hain; `speeds` whole numbers ki list hai. Cuts aise chuno ki saare servers par **sabse bada** time jitna ho sake chhota ho, aur **wo time return karo**. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
