Gaon ke festival mein kuch stages hain. Acts ek ke baad ek hote hain, aur har act ko `cheer` score, `minutes` mein lambai aur `crew` size milta hai. Judges in teeno ka order tay karte hain, aur har ek ke liye ki **zyada** achha hai ya **kam**. Agar do acts teeno mein barabar hon, to jo pehle hua wo aage hai.

**Apna functional interface `Judge` aur class `Stage` likho.**

`Judge` mein hai:
- ek abstract method `int rank(Act a, Act b)`: `a`, `b` se aage ho to negative, `b` aage ho to positive, ye rule faisla na kar sake to `0`;
- `static Judge higher(ToIntFunction<Act> key)`: aisa judge jo badi key ko aage rakhta hai;
- `default Judge flipped()`: ulta rule;
- `default Judge thenBy(Judge next)`: pehle ye rule, aur `next` sirf tab jab ye `0` de.

`Stage` mein constructor `Stage(Judge judge)` aur method `Act perform(Act a)` hai jo `a` ke baad is stage par aage chal raha act return karta hai.

Record `Act(int no, int cheer, int minutes, int crew)` aur baaki program likha hua hai. Wo tumhare methods aur apne ek lambda se ek judge banata hai, aur har act ke baad us stage ke leader ka number print karta hai.
