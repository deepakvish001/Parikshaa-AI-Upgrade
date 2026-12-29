**`Container` class likho**, jo ek bhi part banane se pehle apni wiring ki har galti dhoondhta hai, aur tabhi start hota hai.

**Maker** ko bane hue parts ki list milti hai, needs ke kram mein, aur wo naya part return karta hai.

- `put(name, lifetime, needs, maker)` part jodta hai. Naam liya ja chuka ho ya container start ho chuka ho to false return karta hai aur kuch nahi badalta, warna true. Call ke baad program `needs` list ko doosre kaam mein phir istemal karta hai.
- `check()` kuch nahi banata aur words ki list return karta hai:
  1. `missing:<part>:<need>` har us need ke liye jo kabhi put nahi hui. Part ke alphabetical order mein, phir uski needs ke kram mein.
  2. `circle:<a>+<b>+…` har circle ke liye. Do parts ek hi circle mein hain jab dono ko ek doosre ki zaroorat ho, seedhe ya aur parts ke zariye. Jis part ko khud ki zaroorat ho wo bhi circle hai. Circle ke naam alphabetical order mein hain, aur circles apne pehle naam se chalte hain.
  3. `captive:<holder>:<held>` har us `single` part ke liye jo `request` part pakde hue hai: use uski zaroorat seedhe hai, **ya sirf `fresh` parts ke zariye**. Pehle holder, phir held ke alphabetical order mein.
- `start()` false return karta hai aur kuch nahi banata jab `check()` ke paas batane ko kuch ho. Warna wo har `single` part ek baar banata hai, alphabetical order mein, aur true return karta hai. Doosra `start()` true return karta hai aur kuch nahi banata.
- `serve(name)` ek nayi request sambhalta hai aur part return karta hai. Container start nahi hua ya naam anjaan hai to null (`None`, `nullptr`) return karta hai.

Part bante waqt pehle uski needs li jaati hain, unke kram mein. `single` part ek hi hota hai. `request` part har `serve` mein ek hota hai. `fresh` part har zaroorat wale ke liye naya banta hai.
