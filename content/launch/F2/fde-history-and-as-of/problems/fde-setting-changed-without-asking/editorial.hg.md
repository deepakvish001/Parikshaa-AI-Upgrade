## Samasya

**Har complaint ke liye batao ki uske aane se pehle us setting ka aakhri asli badlav kisne kiya.**

## Samasya samjho

Log ki sabse nayi row aksar jawab nahi hoti. Wo raat ki copy ho sakti hai, jisne kuch nahi badla, ya wo sudhaar jo kisi colleague ne complaint ke baad kiya. Farhan customer ko galat naam lekar call karte.

> **Note:** Log kehta hai "ek row likhi gayi". Kuch badla ya nahi, ye doosra sawaal hai, aur yahan uska jawab sirf do value columns dete hain.

## Hal tak pahuncho

Complaint 71 ko dekho, jo 9 August ko 11:05 par aayi. **Kyun ye example?** Uske log mein ek asli badlav, ek copy, ek doosri setting aur ek baad ka sudhaar hai, har ek ka ek namoona. Copy hatao kyunki no aur no barabar hain, doosri setting ki row hatao, aur 11:30 ka sudhaar hatao. Bacha 2 August ka badlav, jo shop-Kota ne kiya.

NULL ke saath comparison mein dhyaan chahiye. Jab setting ko pehli value milti hai, `old_value` NULL hota hai, aur `old_value <> new_value` true nahi, NULL deta hai. `IS NOT` NULL ko ek value maanta hai aur haan kehta hai.

## Code likho

Subquery har complaint ke liye ek `log_id` chunti hai, pehle time se aur phir `log_id` se sort karke. Bahar ka `LEFT JOIN` un complaints ko rakhta hai jinhe kuch nahi mila.

[[code-tabs]]

## Jaancho aur seekho

Pehli value, hatayi gayi value, ek hi second ke do badlav, aur complaint wale second ka badlav test karo. Log mein bade ID wali late rows bhi daalo. **Time complexity:** `C` complaints aur `L` log rows ke liye `O(C * L)`; account, setting aur time par index ho to har khoj chhoti ho jaati hai.
