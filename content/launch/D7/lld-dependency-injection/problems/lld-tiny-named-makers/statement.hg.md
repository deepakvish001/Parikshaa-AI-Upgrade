**`Container` class likho**, ek box jo parts banana jaanta hai aur part tabhi banata hai jab koi naam se maange.

`Part` mein ek method hai, `describe()`. **Maker** ek function hai jo container leta hai aur naya part return karta hai. Chalte waqt wo usi container se doosre zaroori parts maang sakta hai. Parts aur makers program laata hai.

`Container()` khaali shuru hota hai aur uske chaar methods hain:

- `put(name, maker)` maker ko is naam se rakhta hai. Naam naya hai to true return karta hai. Naam pehle se hai to naya maker purane ki jagah le leta hai, aur false return hota hai. **`put` kabhi maker nahi chalata.**
- `get(name)` is naam ka maker ek baar chalata hai aur part return karta hai. Maker ko **wahi container milta hai jisse maanga gaya**. Kuch rakha nahi jaata: har `get` naya part banata hai.
- `get(name)` us naam par jiska maker nahi hai, exception deta hai jiska message `unknown <name>` hai. Maker khud koi anjaan naam maange to exception pehle caller tak bina badle message ke jaati hai.
- `has(name)` batata hai ki naam ka maker hai ya nahi. Wo kuch nahi banata.
- `names()` saare naamon ki nayi list alphabetical order mein deta hai.

Exception Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument` aur JavaScript mein `Error` hai.

Program ke paas do container hain, `left` aur `right`. Wo ek hi maker dono mein daal sakta hai. Wo parts ko bante waqt 1 se number deta hai, isliye use dikh jaata hai ki part jaldi bana ya zyada baar bana.
