Jin do dishes ke shuru ke steps ek jaise hain, wo cook ko un do se saste padte hain jinme kuch common nahi: common shuruaat ek hi baar pakti hai. Prompts bhi aise hi hain. Agar model server "You are a helpful shop assistant …" pehle hi padh chuka hai, to isi opening wale agle prompt ka sirf apna baaki hissa padhna padta hai. Isliye barabar openings wali requests **ek hi** server ko jaani chahiye. Yahan sab kuch CPU par simulate kiya gaya hai.

`n` requests hain, har ek token numbers ki list. Pehle saari requests **dictionary order** mein lagti hain: pehle tokens ko numbers ki tarah compare karo, barabar hon to doosre, aur aise hi aage; jo list kisi doosri ki shuruaat hai, wo usse pehle aati hai. Phir sorted row ko `s` lagataar hisson mein kaata jaata hai: server 0 pehla hissa leta hai, server 1 agla, server `s − 1` tak. **Servers isi order mein rehte hain**, unki speed kuch bhi ho. Hissa **khaali** ho sakta hai. Har request theek ek hisse mein hai.

Server ne shuru mein kuch nahi padha. Uska **work** uske hisse ki requests ki alag alag non-empty shuruaaton (prefixes) ki ginti hai: jo shuruaat uski kai requests mein common hai, wo ek baar padhi jaati hai. Requests `5 1 2` aur `5 1 3` ki shuruaatein `5`, `5 1`, `5 1 2` aur `5 1 3` hain, isliye work 4 hai. Agar do servers ko shuruaat `5` chahiye, to dono use padhte hain. Khaali hisse ka work 0 hai.

Server j ek second mein `speeds[j]` tokens padhta hai, isliye wo itne time mein khatam karta hai:

$$\text{time}_j = \frac{\text{work}_j}{\text{speeds}_j}$$

**`least_time(requests, speeds)` likho.** `requests` whole numbers ki lists ki list hai, kisi bhi order mein, aur usme barabar requests ho sakti hain; `speeds` whole numbers ki list hai. Cuts aise chuno ki saare servers mein **sabse bada** time jitna ho sake utna chhota ho, aur wo time return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
