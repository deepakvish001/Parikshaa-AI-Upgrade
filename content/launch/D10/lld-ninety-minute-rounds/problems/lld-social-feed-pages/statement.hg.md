**`Network` class likho**, jahan members ek doosre ko follow karte hain, post karte hain, posts hide karte hain aur apni feed page dar page padhte hain.

Teen chhote types diye hue hain. `Post` mein `id`, `author` aur `text` hain. `Page` mein `items` hai, post numbers ki list, aur `next`. `Filter` interface mein `allows(post)` hai; program apne filters khud laata hai.

`Network()` khaali shuru hota hai. Ye methods true dete hain, ya mana hone par false, aur tab kuch nahi badalta. Anjaan member ya jo post hai hi nahi, uske liye hamesha mana.

- `join(name)`: naam istemal mein ho to mana.
- `follow(name, other)`: khud ke liye, pehle se follow kar raha ho, ya dono mein se kisi ne doosre ko block kiya ho, to mana. `unfollow(name, other)`: follow na kar raha ho to mana.
- `block(name, other)`: khud ke liye ya `name` pehle hi block kar chuka ho to mana. Dono ek doosre ko follow karna band kar dete hain. `unblock(name, other)`: `name` ne `other` ko block na kiya ho to mana; purane follows wapas nahi aate.
- `editPost(name, id, text)`, `deletePost(name, id)`: sirf author ke liye.
- `hide(name, id)`: ye post `name` ko phir kabhi nahi dikhti. Pehle se hidden ho to mana.
- `addFilter(name, filter)`: ab se `name` sirf wo posts dekhta hai jinhe uske **saare** filters allow karte hain.

`post(name, text)` nayi post ka number deta hai: 1, 2, 3 aise, ya anjaan member ke liye `0`. Koi number do baar istemal nahi hota, delete ke baad bhi nahi.

Member ki **feed** mein uski apni posts aur un sabki posts hain jinhe wo **is waqt** follow karta hai, hidden posts aur filter ki roki hui posts ke bina. Filters text ko abhi jaisa hai waisa dekhte hain. Sabse nayi matlab sabse bada number.

- `page(name, before, size)` ek `Page` deta hai: feed ki sabse nayi `size` posts jinka number `before` se kam hai, nayi pehle; `before = 0` matlab sabse upar se. Zaroori nahi ki `before` koi maujood post ho ya feed mein ho. `next` page ka aakhri number hai agar feed mein uske neeche aur posts hain, warna `0`.
- `newer(name, after)` batata hai feed ki kitni posts ka number `after` se bada hai.

Anjaan member ke liye page khaali hai aur `next` 0, aur `newer` 0 hai.

Python mein: `edit_post`, `delete_post`, `add_filter`.
