**`OrderNotifier` class likho**, jo logon ko unke orders ke baare mein us sender se batata hai jo use diya jaaye.

`Sender` interface diya hua hai. Uska method `send(to, text)` ek message pahunchane ki koshish karta hai aur pahuncha to `true`, nahi to `false` deta hai.

`OrderNotifier(sender)` ke ye methods hain:

- `follow(order, person)`: ab se is person ko is order ki khabar milegi. `true` deta hai, ya `false` jab person is order ko pehle se follow karta hai.
- `change(order, status)`: order ka naya status hai. Is order ke har follower ko ek message jaata hai, us kram mein jisme unhone follow karna shuru kiya. Text mein order, shabd `is` aur status hain, ek-ek space ke saath: `o7 is packed`. Return karta hai kitne messages pahunche. Agar order ka yahi status pehle se hai to kuch nahi bheja jaata aur jawab `0` hai. Status tab bhi yaad rehta hai jab order ko koi follow nahi karta.
- `retry()`: har waiting message ko phir bhejta hai, us kram mein jisme wo pehli baar fail hue, har ek ko ek baar. Return karta hai kitne pahunche.
- `waiting()`: kitne messages wait kar rahe hain.

**Jo message nahi pahuncha wo wait karta hai**, aur uske baad ke messages phir bhi bheje jaate hain. Wo apne hi text ke saath wait karta hai, chahe order ka baad mein naya status aa jaaye. Jab `retry()` use pahuncha de tab uska wait khatam; phir fail ho to wo apni jagah par rehta hai.

Jo person baad mein follow kare use purane status nahi bataye jaate.

Program apna sender deta hai, ek fake: wo kuch nahi pahunchata, har call likh leta hai, aur jo log switched off hain unhe mana kar deta hai.
