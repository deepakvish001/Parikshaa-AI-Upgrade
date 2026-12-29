Steps ki list chalao, aur koi step mana ho jaaye to usse pehle ke saare steps wapas lo.

Ek furniture rental ke agent ne sofa hold kiya aur van book ki. Phir building ne lift dene se mana kar diya, aur agent bas ruk gaya. Van bekaar mein aa gayi.

**`run_steps(desk, steps)` likho.** `steps` dicts ki list hai, usi kram mein jisme unhe chalna hai:

- `"tool"` aur `"arg"`: kya call karna hai.
- `"undo"`: wo tool jo is step ko wapas leta hai, ya `None` jab step sirf padhta hai aur kuch badalta nahi.

`desk.call(tool, arg)` ek call karta hai. Ye `{"ok": True, "ref": "K-3"}` lautata hai, jahan `ref` abhi bani cheez ka number hai, ya `{"ok": False, "why": "..."}`. Mana ki hui call ne kuch nahi badla.

1. Agar har step chal jaye, to `{"done": True, "failed": None, "why": None}` **return karo**.
2. Agar koi step mana ho jaye, to aage ka koi step mat chalao. Jo steps chal gaye the unhe wapas lo, **aakhri wala sabse pehle**: jiska undo hai, uske liye `desk.call(undo, ref)` call karo, us `ref` ke saath jo usi step ko mila tha. Undo kabhi mana nahi hota.
3. Phir `{"done": False, "failed": tool, "why": why}` **return karo**, mana hue tool aur uski di hui wajah ke saath.
