**`PluginRegistry` aur do plug-ins `RunningTotal` aur `UpperLimit` likho.** Registry plug-in ko naam se banati hai, par uske code mein kisi plug-in ka naam nahi hota.

Diya hua hai: `Plugin` interface jisme ek method hai, `handle(number)`, jo ek number return karta hai; aur `Maker`, ek function jo whole number `setting` leta hai aur naya `Plugin` return karta hai. (Java mein `Maker` ek interface hai jisme `make(setting)` method hai; lambda chalega.)

`PluginRegistry()` khaali shuru hoti hai:

- `register(name, maker)` maker ko `name` ke neeche rakhta hai aur `true` deta hai. Naam liya hua ho to purana maker rehta hai aur `false` milta hai.
- `unregister(name)` naam hatata hai aur `true` deta hai, ya `false` agar wo hai hi nahi. Bane hue plug-ins chalte rehte hain, aur naam phir se khaali ho jaata hai.
- `create(name, setting)` maker ko `setting` ke saath call karta hai aur plug-in return karta hai. Anjaan naam par kuch nahi lautata (`None`, `null`, `nullptr`). **Har aise `create` par maker ek baar call hota hai, aur kisi waqt nahi.**
- `names()` naam alphabetical kram mein deta hai, ek nayi list mein jise caller badal sakta hai.

Plug-ins:

- `RunningTotal(start)`: `handle` number ko ek sum mein jodta hai jo `start` se shuru hota hai, aur sum return karta hai.
- `UpperLimit(limit)`: `handle` number return karta hai, par zyada se zyada `limit`.
- Dono mein ek static method `install(registry)` hai. Wo apni class ka maker register karta hai, `total` aur `limit` naam se, aur wahi return karta hai jo `register` ne diya.

Program apne plug-in ke makers bhi register karta hai, aur unki calls ginta hai. C++ mein `register` reserved word hai, isliye wahan method ka naam `registerMaker` hai.
