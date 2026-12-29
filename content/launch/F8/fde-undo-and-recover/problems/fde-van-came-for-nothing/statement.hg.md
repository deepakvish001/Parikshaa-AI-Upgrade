Ek furniture rental apni deliveries ek agent se set karwata hai: sofa hold karo, van book karo, building ki lift book karo, customer ko time bhejo. Pichhle hafte ek building ne lift dene se mana kar diya. Agent wahin ruk gaya aur "sorry" bol diya. Par sofa nau din tak hold par pada raha, aur van bekaar mein aa gayi.

**`run_steps(desk, steps)` likho.** Ye ya to saare steps karta hai, ya peeche kuch nahi chhodta.

`steps` dicts ki list hai, usi kram mein jisme unhe chalna hai:

- `"tool"` aur `"arg"`: kya call karna hai.
- `"undo"`: wo tool jo is step ko wapas leta hai, ya `None` jab step sirf padhta hai aur kuch badalta nahi.

`desk.call(tool, arg)` ek call karta hai. Ye `{"ok": True, "ref": "K-3"}` lautata hai, jahan `ref` abhi bani cheez ka number hai, ya `{"ok": False, "why": "..."}`. Mana ki hui call ne kuch nahi badla.

Agar har step chal jaye, to `{"done": True, "failed": None, "why": None}` return karo.

Agar koi step mana ho jaye, to aage ka koi step mat chalao. Jo steps chal gaye the unhe wapas lo, **aakhri wala sabse pehle**: jiska undo hai, uske liye `desk.call(undo, ref)` call karo, us `ref` ke saath jo usi step ko mila tha. Is problem mein undo kabhi mana nahi hota. Phir `{"done": False, "failed": tool, "why": why}` return karo, mana hue tool aur uski di hui wajah ke saath.
