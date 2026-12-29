**`Drive` class likho**, jo folders aur files rakhti hai aur tay karti hai ki kaun unhe padh ya badal sakta hai.

`Clock` interface diya hua hai: `now()` minute deta hai. Drive `Drive(clock)` se banti hai. Ek drive mein item ke naam alag alag hote hain, folder aur file milakar. Teen rights hain: `write` mein `read` shaamil hai, aur `none` kuch nahi karne deta.

**Kisi item par user ka kaunsa right hai.** Top folder ke owner ke paas uske neeche har cheez par hamesha `write` hai. Baakiyon ke liye pehle item dekho, phir uska folder, aur aise hi upar: jo pehla us user ke saath share hua mile, wahi tay karta hai. Koi na mile to right `none` hai.

Ye methods true dete hain, ya mana hone par false (aur tab kuch nahi badalta):

- `openSpace(user, folder)` top folder banata hai jiska owner `user` hai. Naam istemal mein ho to mana.
- `addFolder(user, item, folder)`, `addFile(user, item, folder)` ko `folder` par `write` aur naya naam chahiye.
- `share(user, item, other, right)` `item` par `other` ka right rakhta hai, wahan ke purane ki jagah. Sirf owner ise call kar sakta hai, aur apne khud ke naam ke liye nahi.
- `move(user, item, folder)` ko dono par `write` chahiye. Top folder ke liye mana, aur tab bhi jab `folder` khud `item` ho ya uske andar ho. Item par jo share hua tha wo uske saath rehta hai.
- `remove(user, item)` ko `write` chahiye. Andar ka sab kuch bhi jaata hai, uske har link ke saath. Naam phir khaali ho jaate hain.
- `can(user, item, right)`: kya user ke paas wahan `read` ya `write` hai?
- `cutLink(user, link)` link khatam karta hai, wo bhi jiske minute poore ho chuke hon. Sirf link banane wala ya item ka abhi ka owner kar sakta hai, time khatam hone ke baad bhi; doosri baar cut karna mana hai.

Anjaan item ya link, ya `folder` ki jagah file, ye bhi mana hai.

- `makeLink(user, item, right, minutes)` ko item par wahi right chahiye. Ye `link1`, `link2` aise deta hai, ya mana hone par `""`; mana hone par number kharch nahi hota.
- `canByLink(link, item, right)`: link apne item par aur jo abhi uske andar hai us par chalta hai, banne ke baad `minutes` minute se kam tak. Wo kabhi usse zyada nahi deta jo **banane wale ke paas pooche gaye item par is waqt hai**.
- `namesIn(user, folder)` seedhe andar ke wo naam deta hai jo user padh sakta hai, alphabetical order mein. User folder na padh sake to list khaali hai.

Python mein: `open_space`, `add_folder`, `add_file`, `cut_link`, `make_link`, `can_by_link`, `names_in`.
