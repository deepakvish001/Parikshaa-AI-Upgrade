Manual ke har part ko aisi ID do jo agle edition mein bhi wahi rahe, agar uska content wahi hai.

Mechanics service manual ke parts par ID se notes lagate hain. IDs upar se 1, 2, 3 … thi. Naye edition mein aage ek page zyada tha, aur har note galat part par chala gaya.

**`part_ids(parts)` likho.** Ise **ek** edition ke parts milte hain, upar se neeche, doosra edition kabhi nahi dikhta. Har part ek dict hai jisme `model`, `path` (uske upar ki headings ki list), `page` aur `text` hain.

Do parts ka **content ek hai** agar unka `model`, `path` aur `text` barabar hain. `text` mein white space ka jhund ek space gina jaata hai, aur siron ka nahi gina jaata. `page` content nahi hai.

**Har part ki ek ID wali list usi kram mein return karo.** ID kaisi dikhegi, ye tum tay karte ho. Program purane aur naye edition ko milata hai:

1. ID 1 se 40 characters ka text hai.
2. Ek edition mein saari IDs alag hain, ek jaise content wale parts ki bhi.
3. Naye part ki ID purane part jaisi **tabhi** hoti hai jab dono ka content ek ho.
4. Agar koi content kai baar hai, to uski pehli copy ki ID dono editions mein ek hai, doosri copy ki bhi, aur aise hi aage.
