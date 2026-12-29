**`describe(fn)` likho: jo card model ko tool ke baare mein batata hai, use Python function `fn` se hi banao.**

Hotel ke tool cards haath se likhe gaye the. `book_room` ko naya argument mila, card kisi ne nahi badla, aur ek hafte tak model bina floor ke rooms book karta raha.

Module `inspect` ka `inspect.signature(fn).parameters` madad kar sakta hai. **Chaar keys wala dict return karo:**

- `"name"`: function ka naam.
- `"description"`: uske docstring ka pehla paragraph (pehli khaali line se pehle ka sab kuch), ek line mein. Spaces aur line breaks ka har jhund ek space ban jaata hai, aur siron par koi nahi bachta. Sirf spaces wali line bhi khaali hai. Pehle word se pehle ki khaali lines nahi gini jaati. Docstring nahi: khaali text.
- `"parameters"`: har argument ke naam se `{"type": ...}` tak ek dict. Type annotation se aata hai: `str` ka `"string"`, `int` ka `"integer"`, `float` ka `"number"`, `bool` ka `"boolean"`, `list` ka `"array"`; annotation na ho to `"any"`. Argument ka default hai to `"default"` bhi jodo, **chahe wo jo bhi ho**: `None`, `0`, `False` aur `""` bhi.
- `"required"`: bina default wale arguments ki list, code ke kram mein.

Jis argument ka naam `_` se shuru hota hai, jaise `_staff`, use tumhara server bharta hai: use har jagah se chhod do. Kuch functions ke arguments ke beech akela `*` hota hai; uske baad wale baaki sab ki tarah hi likhe jaate hain.
