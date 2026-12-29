Ek chhote web page ki **`Text` aur `Element` classes likho**. Page print ho sakta hai, usme search ho sakta hai, aur beech mein badlaav ho sakta hai, tab bhi jab usme aise nodes hon jo tumne kabhi dekhe nahi.

`PageNode` interface diya hua hai:

- `render()`: node ek string ke roop mein.
- `select(tag, cls)`: match karne wale saare elements ki list, **ye node khud bhi shaamil hai**, usi kram mein jisme wo `render()` mein khulte hain. Element tab match karta hai jab `tag` `*` ho ya uska tag, aur `cls` `*` ho ya uski ek class. List mein page ke apne elements hote hain, copies nahi.
- `replace(old, fresh)`: is node ke **neeche**, kitni bhi gehrai par, wahi object `old` dhoondhta hai; jo node bas waisa dikhta hai wo nahi ginta. Mil jaaye to `fresh` ki ek copy uski jagah leti hai aur jawab `true` hai. Warna kuch nahi badalta aur jawab `false` hai.
- `copy()`: naya node jo waisa hi dikhta hai aur is node se aisi koi cheez share nahi karta jo badal sakti ho, kitni bhi gehrai par.

Tum likhoge:

- `Text(words)`: `words` hi render hota hai. Ye element nahi hai, aur iske neeche kuch nahi hota.
- `Element(tag, classes)`: `classes` caller ki list hai, jo use baad mein badal sakta hai. Render hota hai `<p class="big hot">`, phir andar ki cheezein, phir `</p>`. Class na ho to `<p>` aur `</p>`, tab bhi jab andar kuch na ho.
  - `append(node)` node ko element ke end mein rakhta hai.
  - `addClass(cls)` end mein class jodta hai, agar element ke paas pehle se na ho.

`fresh` kuch bhi ho sakta hai: usi page ka node, khud `old`, ya `old` ke bahar ka poora page. Uski copy waisi dikhti hai jaisa `fresh` badlaav se pehle tha.

Program ke paas apna ek `PageNode` hai, `Frame`. Wo `{`, ek node, `}` render hota hai, aur khud element nahi hai. Program har node ko sirf ek baar append karta hai.

Python mein: `add_class`. C++ mein `select` plain pointers deta hai.
