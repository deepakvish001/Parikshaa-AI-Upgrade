Hotel ke helper ke paas har tool ka ek card hai: uska naam, wo kya karta hai, uske arguments. Model yahi cards padhta hai. Ye haath se ek alag file mein likhe gaye the. March mein `book_room` ko ek naya argument mila, card kisi ne nahi badla, aur ek hafte tak model bina floor ke rooms book karta raha. Ab se card function se hi banega.

**`describe(fn)` likho.** `fn` ek Python function hai. Module `inspect` madad kar sakta hai: `inspect.signature(fn).parameters`. Chaar keys wala dict return karo:

- `"name"`: function ka naam.
- `"description"`: uske docstring ka pehla paragraph, yaani pehli khaali line se pehle ka sab kuch, ek hi line mein: spaces aur line breaks ka har jhund ek space ban jaata hai, aur siron par koi nahi bachta. Sirf spaces wali line bhi khaali hai, aur pehle word se pehle ki khaali lines nahi gini jaati. Docstring nahi: khaali text.
- `"parameters"`: har argument ke naam se `{"type": ...}` tak ek dict. Type annotation se aata hai: `str` ka `"string"`, `int` ka `"integer"`, `float` ka `"number"`, `bool` ka `"boolean"`, `list` ka `"array"`; annotation na ho to `"any"`. Agar argument ka default hai, to `"default"` bhi jodo, **chahe wo jo bhi ho**: `None`, `0`, `False` aur `""` bhi defaults hain.
- `"required"`: bina default wale arguments ki list, code ke kram mein.

Jis argument ka naam `_` se shuru hota hai use tumhara server bharta hai, jaise `_staff`, yaani kaun logged in hai. Model ko iska pata nahi hona chahiye: use har jagah se chhod do. Kuch functions ke arguments ke beech akela `*` hota hai; uske baad wale arguments baaki sab ki tarah hi likhe jaate hain.
