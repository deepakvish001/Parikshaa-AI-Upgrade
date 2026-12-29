**Class `TokenCounter` likho.** `TokenCounter(board)` ek department ka board sambhalta hai. Uska method `async def take(self)` naya token number deta hai: board ka aakhri number plus `1`, wapas likha hua. `await board.read()` number deta hai aur `await board.write(x)` `x` likhta hai. `d` departments hain, aur ek board ke liye kai requests saath chalti hain.

Ek department ke do patients ko ek jaisa token nahi milna chahiye, aur department ke patients ko tokens usi order mein milein jisme unhone maange. **Departments ko ek doosre ka wait nahi karna chahiye.**

Program har department ke liye ek `TokenCounter` banata hai, saari requests input order mein ek saath shuru karta hai, aur ginta hai ki ek hi pal mein zyada se zyada kitne boards update ho rahe the.
