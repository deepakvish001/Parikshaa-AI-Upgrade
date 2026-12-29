**`Club` class ko aise badlo ki naya rule ek baar jode aur wo teeno sign-up desk par lage.**

Starter chalta hai, par har desk ke paas unhi checks ki apni copy hai. Naye rule ke liye usme koi jagah nahi.

- `Club()` bina member aur bina jode hue rule ke shuru hota hai.
- `player(name, age)`: desk ka apna check 12 se kam `age` ko `young` kehkar mana karta hai.
- `coach(name, years)`: desk ka apna check 2 se kam `years` ke kaam ko `fresh` kehkar mana karta hai.
- `guest(name, days)`: desk ka apna check 7 se zyada `days` ko `long` kehkar mana karta hai.
- `addRule(rule)` naya hai. Ab se ye rule har desk par poocha jaata hai.
- `members()` naam usi kram mein deta hai jisme wo jude.

Har desk ek word return karta hai. Wo is kram mein check karta hai, aur jo check pehle mana kare uska word milta hai:

1. 3 se kam characters ka naam: `short`.
2. Jo naam pehle se member hai, kisi bhi desk se: `taken`.
3. Jode hue rules, jis kram mein jode gaye.
4. Desk ka apna check.

Koi mana na kare to naam member ban jaata hai aur desk `ok` return karta hai. Naya rule kisi member ko kabhi nahi hatata.

`Rule` interface diya hua hai. Uska method `refuse(name)` mana karne ka word deta hai, ya khaali text jab naam theek ho. Tumhari class ke aas paas ke program ke paas apne rules hain aur wo unhe deta hai.

Python mein method ka naam `add_rule` hai.
