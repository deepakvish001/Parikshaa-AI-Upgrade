**`Warehouse` class likho**, jo racks par saamaan rakhti hai, use orders ke liye reserve karti hai, picking list banati hai aur returns leti hai. Madad ke liye apni classes khud bana sakte ho.

`Walk` interface diya hua hai: `rank(rack, pieces)` us rack ke liye ek number deta hai jis par uthaye jaane wale item ke `pieces` piece hain. Uthane wala sabse chhote number wale rack par pehle jaata hai. Program ke paas apne walks hain.

`Warehouse(walk)` bina rack ke shuru hota hai.

- `addRack(rack, room)`: rack jisme kul `room` piece tak aate hain, kisi bhi item ke. Naam pehle se ho to false.
- `putAway(item, quantity)`: racks ko jitni jagah ho utna bharta hai. Jin racks par ye item pehle se hai wo pehle, phir baaki; dono group mein judne ke kram se. Bharne ke kram mein `rack:quantity` ki list return karta hai. **Sab ya kuch nahi**: saare racks ki khaali jagah kam pade to kuch nahi rakha jaata aur list khaali hoti hai.
- `available(item)`: racks par rakhe wo piece jo kisi khule order ke liye reserve nahi hain.
- `reserve(order, item, quantity)`: order ke liye piece reserve karta hai; wo rack par hi rehte hain. Ek order ke kai call jud jaate hain. Piece kam hon ya order pick ho chuka ho to false, aur kuch nahi badalta. Pehla safal call order ko kholta hai.
- `pick(order)`: order ka saara reserve saamaan racks se utaarta hai. Items us kram mein aate hain jisme is order ne unhe pehli baar reserve kiya. Har item ke liye, use rakhne wale racks ka rank ek hi baar liya jaata hai, uska koi piece uthne se pehle; barabar rank par pehle juda rack jeetta hai. `rack:item:quantity` ki list return karta hai, har istemal hue rack ki ek entry. Order khula na ho to khaali. Pick hua order hamesha ke liye band hai.
- `cancel(order)`: khule order aur uske reserve ko bhula deta hai; naam phir se istemal ho sakta hai. Order khula na ho to false.
- `takeBack(order, item, quantity, good)`: jo pehle fit ho wahi return karta hai: aisa koi order pick na hua ho to `unknown`, is order se is item ke saare return milkar pick se zyada ho jaayein to `many`, piece achhe hon par rakhe na ja sakein to `full`, warna `ok`. Achhe piece `putAway` ki tarah rakhe jaate hain. Kharab piece kabhi rack par nahi jaate.
- `damaged(item)`: kitne kharab piece wapas aaye.
- `show(rack)`: `item:quantity` ki nayi list alphabetical kram mein, sirf wo items jo wahan hain; rack pata na ho to khaali.

Program har mili list ko print karke khaali kar deta hai. Python ke naam: `add_rack`, `put_away`, `take_back`.
