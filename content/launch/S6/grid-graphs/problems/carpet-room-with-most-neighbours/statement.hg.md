Museum ka floor plan `n` rows aur `m` columns ka grid hai. Har tile ke carpet ka ek colour hai, jo ek small letter se likha hai.

**Room** **same colour** ki tiles ka sabse bada group hai jisme kisi bhi tile se kisi bhi doosri tile tak upar, neeche, left ya right steps se, usi colour par rehkar, ja sakte ho. Do rooms **neighbour** hain agar ek ki koi tile doosre ki kisi tile se side share karti hai. Sirf kone se chhoona nahi gina jaata.

**Wo room dhoondo jiske sabse zyada alag-alag neighbour rooms hain.** Har neighbour ek hi baar gina jaata hai, chahe saajha border kitna bhi lamba ho. Agar kai rooms barabar hon, to wo lo jiski pehli tile sabse pehle aati hai, row by row, left se right padhne par. Us pehli tile aur neighbours ki ginti batao.

Function `busiestRoom(plan)` likho (Python aur C me: `busiest_room`) jo row, column aur count lautaye. Rows aur columns 1 se gine jaate hain.
