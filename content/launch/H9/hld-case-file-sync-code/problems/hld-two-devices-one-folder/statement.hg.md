**Ek class `Folder` likho: wo server jo survey files ka ek folder kai laptops par ek jaisa rakhta hai. Laptops offline kaam karte hain aur baad me sync karte hain.**

File ka content block ke naamon ki list hai, jaise `["a1", "c7"]`, ya `None` jab file deleted ho. Folder ka ek counter hai, jo 0 se shuru hota hai. Store hua har badlaav usme 1 jodta hai, aur naya number badli hui file ka **version** hai. Jo file kabhi store nahi hui, wo deleted maani jaati hai, version 0 ke saath.

- `give(block)`: ek block aata hai. Server use hamesha ke liye rakhta hai.
- `push(laptop, name, base, blocks)`: ek laptop ne file badli. `base` file ka wo version hai jisse usne shuru kiya tha. Niyam upar se neeche dekho, aur jo pehla niyam lagu ho, sirf wahi lagao:
  1. `blocks` me se kuch server ke paas nahi: kuch mat badlo, `("need", missing)` lautao. `missing` me wahi naam hain, file ke kram me, aur har naam sirf ek baar. `None` ko koi block nahi chahiye: niyam 2 par jao.
  2. File ka content pehle se `blocks` hai: kuch mat badlo, `("same", name, version)` lautao.
  3. `base` file ke abhi ke version ke barabar hai, ya abhi ka version isi laptop ne store kiya tha, `base` chahe kuch bhi ho: `blocks` store karo, naye version ke saath `("saved", name, version)` lautao.
  4. Yahan se aage doosre laptop ke saath conflict hai. `blocks` `None` hai: server wala edit jeetta hai. Kuch mat badlo, `("kept", name, version)` lautao.
  5. File server par deleted hai: phir edit jeetta hai. Niyam 3 ki tarah store karo aur lautao.
  6. Dono edit hain: dono rakho. File waisi hi rehti hai, aur `blocks` ek copy me jaate hain jiska naam `name~laptop~k` hai. `k` 1 ya usse bada sabse chhota number hai jiske liye is naam ki file kabhi store nahi hui, ya uska abhi ka content bilkul yahi hai. Kabhi store nahi hui ho to copy store karo. Content yahi ho to kuch mat badlo: counter wahi rehta hai aur `copy_version` uska abhi ka version hai. `("copy", copy_name, copy_version)` lautao. Delete ho chuki copy ka naam dobara nahi liya jaata.
- `changes(since)`: `(version, name, blocks)` ki list, har us file ke liye jiska version `since` se bada hai, sabse chhota version pehle. Deleted files bhi isme hain, `None` ke saath.

**Java, C++ aur JavaScript me.**

- Delete ho chuki file ka content Java aur JavaScript me `null` hai aur C++ me `nullopt` (`Blocks` ek `optional` hai).
- Java: `push` ek `Answer` lautata hai: rule 1 ke liye `Answer.need(missing)`, warna rule ke word ke saath, jaise `Answer.of("saved", name, version)`. C++: `{"need", "", 0, missing}`, warna `{"saved", name, version}`.
- JavaScript: `push` rule 1 ke liye `{ word: "need", missing }` lautata hai, warna `{ word: "saved", name, version }`. Copy ke liye har language me `name` aur `version` copy ke hote hain.
- `changes` `Change` ki list lautata hai, jisme `version`, `name` aur `blocks` hain; JavaScript me objects `{ version, name, blocks }`.
