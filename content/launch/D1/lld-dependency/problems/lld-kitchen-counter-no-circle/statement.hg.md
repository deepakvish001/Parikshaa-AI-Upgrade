**Canteen ki `Kitchen` aur `Counter` classes likho**, taaki kitchen ko counter ke baare mein kuch pata na ho.

Counter kitchen ko dishes deta hai, aur kitchen ko batana hota hai ki dish kab ready hai. Agar dono classes ek doosre ko jaantin to ye ek circle hota. Isliye kitchen sirf diye hue interface `ReadyListener` se baat karti hai, jisme ek method hai, `ready(number)`. `Counter` use implement karta hai.

`Kitchen(stoves)`:

- `setListener(listener)`: ab se is listener ko bataya jaata hai. Shuru mein koi nahi hota, aur tab kisi ko nahi bataya jaata.
- `cook(number, minutes)`: ek dish leta hai. Stove free ho to turant shuru hoti hai, warna wait karti hai. Waiting dishes aane ke kram mein shuru hoti hain.
- `passTime(minutes)`: itne minutes beet-te hain, **ek ke baad ek**. Har minute mein stove par rakhi har dish ek minute pakti hai. Phir poori hui dishes apne stove chhodti hain, aur har ek ke liye `ready(number)` ek baar call hota hai, us kram mein jisme wo `cook` ko di gayi thin. Uske baad waiting dishes free stoves par shuru hoti hain; wo agle minute se pakti hain.
- `cooking()`: stoves par rakhi dishes ke numbers, us kram mein jisme wo `cook` ko di gayi thin.

Listener ko jab bataya ja raha ho tab bhi wo `cook` call kar sakta hai.

`Counter(kitchen)`:

- `order(table, minutes)`: ek dish order karta hai aur uska number deta hai: `1`, `2`, `3`, … **Ek table ki kitchen mein zyada se zyada ek dish hoti hai.** Wahan uski koi na ho to dish abhi kitchen ko di jaati hai, warna counter par wait karti hai.
- `ready(number)`: ye dish serve ho gayi. Agar uski table ki agli dish wait kar rahi hai to wo turant kitchen ko di jaati hai. Jo number is counter ne kitchen ko nahi diya use ignore karte hain.
- `served()`: serve hue numbers ki nayi list, pehle serve hua pehle.
- `waiting(table)`: is table ki kitni dishes order hui hain par abhi serve nahi hui.

Program dono ko `setListener` se jodta hai. Wo beech mein apna listener bhi laga sakta hai, jo har number likhta hai aur aage bhej deta hai. Wo kitchen ko apni dishes bhi deta hai jinke numbers `5001` se shuru hote hain, aur `served()` se mili har list ko khaali kar deta hai.

Python mein methods ke naam `set_listener` aur `pass_time` hain.
