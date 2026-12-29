Ek property portal builder ke sales system se link bhejkar flat maangta hai. Kuch searches khaali laut aati hain: project "Sky/Line Phase 2", ilaaka "Bandra & Khar", aur har wo search jismein space hai. Builder ki team kehti hai: "Jo tum soch rahe ho, tum wo maang hi nahi rahe."

**`search_link(base, path, params)` likho** aur poora link return karo, ek text.

- `base` shuruaat hai, jaise `https://sales.builder.example/api`. Uske ant mein ek `/` ho sakta hai ya nahi bhi. `base` aur `path` ke pehle hisse ke beech theek ek `/` aata hai.
- `path` texts ki list hai, jo `/` se judti hai. Har text **ek** hi hissa hai, chahe uske andar `/` ho.
- `params` `[name, value]` pairs ki list hai. `?` ke baad wo `name=value` ban kar apne kram se aate hain, beech mein `&`. Likhne ko kuch na ho to `?` bhi nahi.

Value ye ho sakti hai:

- `None`: filter lagaya hi nahi gaya, isliye pair chhod do;
- text ya poora number: use likho, khaali text ko bhi (`name=`);
- `True` ya `False`: `true` ya `false` likho;
- texts aur numbers ki list: har item ka ek pair, sabka naam wahi; khaali list se kuch nahi likhna.

**Encoding.** Hisson, naamon aur values mein `A-Z a-z` letters, digits aur `-`, `_`, `.`, `~` waise hi rahte hain. Baaki sab apne har UTF-8 byte ke liye `%` aur do capital hex digits ban jaata hai. Builder ka system `+` ko space nahi samajhta: space `%20` hai.
