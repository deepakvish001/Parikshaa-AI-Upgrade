**`HigherMarks`, `ByName`, `Reversed`, `InOrder` aur `MeritList` classes likho**, taaki merit list aise niyamon se sort ho sake jo eenton ki tarah jode jaate hain.

Do cheezein di hui hain. `Student` ke paas `name`, `age` aur `marks(subject)` method hai, jahan `subject` `maths`, `science` ya `total` hai. `Rule` interface mein ek method hai, `compare(a, b)`, do students ke liye. Wo `0` se kam number deta hai jab `a` `b` se pehle aata hai, `0` se zyada jab `b` `a` se pehle aata hai, aur `0` jab niyam tay nahi kar sakta. **Sirf sign ka matlab hai, number kitna bada hai uska nahi.**

- `HigherMarks(subject)`: jiske `subject` mein zyada marks hain wo pehle.
- `ByName()`: jo naam alphabet mein pehle hai (characters ki tulna karo) wo pehle.
- `Reversed(rule)`: jo `rule` kehta hai uska ulta. Jo `rule` tay nahi kar sakta wo tay nahi hota.
- `InOrder(rules)`: list ke niyamon se ek ke baad ek poochta hai. Jo pehla tay kar sake wahi tay karta hai. Koi niyam na ho, ya koi tay na kare, to jawab `0` hai. Program baad mein apni list badalta rehta hai. Usse tumhara `InOrder` nahi badalna chahiye.
- `MeritList(rule)` bina students ke shuru hoti hai:
  - `add(student)` student jodta hai. Koi naam do baar nahi aata.
  - `setRule(rule)` niyam badalta hai.
  - `names()` saare naamon ki list deta hai, niyam se sort ki hui. Jin students ko niyam alag nahi kar sakta wo jodne ke kram mein rehte hain.
  - `rank(name)` 1 plus un students ki ginti deta hai jinhe niyam is student se pehle rakhta hai, isliye jo tay nahi hue unka rank ek hi hai. Anjaan naam par `0`.

Program ke paas apna ek niyam hai, `Younger`. Python mein method ka naam `set_rule` hai.
