Generator `source` se aane wale doodh ke can (har value can ke litres) ko stations se diye order me guzaaro. Har station ek pair `(name, x)` hai:

- `add x`: can me `x` litre jodta hai.
- `over x`: can ko tabhi jaane deta hai jab usme `x` se **zyada** litre hon.
- `every x`: apne paas aaye can ginta hai, aur sirf x-wan, 2x-wan, 3x-wan, … aage bhejta hai.
- `first x`: apne paas aaye pehle `x` can bhejta hai aur phir khatam.

**`build(source, stations)` likho.** Ye end se nikalne wale cans ka generator return kare. Ise `source` se can tabhi khinchna hai jab agle result ke liye chahiye. Khatam `first` station dobara nahi khinchta, aur `first 0` se hokar kuch nahi khinchta.

Aas paas ka program `m` results ek ek karke maangta hai. Har ek ke liye litres, ya `-1` agar line me kuch nahi bacha, aur `source` se ab tak khinche cans print karta hai.
