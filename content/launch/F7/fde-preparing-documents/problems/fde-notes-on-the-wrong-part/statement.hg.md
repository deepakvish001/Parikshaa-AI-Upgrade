Mechanics service manual ke kisi part par note laga sakte hain: "yahan lamba spanner lo". Har note uske part ki ID ke saath store hota hai. IDs upar se neeche 1, 2, 3 … thi. Phir pump company ne naya edition bheja jisme aage ek page zyada tha, aur har note galat part par lag gaya.

**`part_ids(parts)` likho.** Ise **ek** edition ke parts milte hain, upar se neeche, aur ye har part ki ek ID wali list lautata hai, usi kram mein. Doosra edition ise kabhi nahi dikhta. Har part ek dict hai jisme `model`, `path` (uske upar ki headings ki list), `page` aur `text` hain.

Do parts ka **content ek hai** agar unka `model`, unka `path` aur unka `text` barabar hain. `text` mein white space ka koi bhi jhund ek space gina jaata hai, aur siron ka white space nahi gina jaata. `page` content nahi hai.

ID kaisi dikhegi, ye tum tay karte ho. Program tumhara function purane aur naye edition ke liye chalata hai aur dekhta hai:

1. ID 1 se 40 characters ka text hai. Search index ki yahi limit hai.
2. Ek edition mein kisi do parts ki ID ek nahi hoti, ek jaise content wale do parts ki bhi nahi.
3. Naye edition ke part ki ID kisi purane part jaisi **tabhi** hoti hai jab dono ka content ek ho.
4. Agar koi content ek edition mein kai baar hai, to uski pehli copy ki ID dono editions mein ek hai, doosri copy ki bhi, aur aise hi aage.
