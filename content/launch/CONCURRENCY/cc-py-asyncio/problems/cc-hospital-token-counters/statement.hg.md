Ek hospital mein `d` departments hain. Har department apna aakhri token number ek dheeme display board par rakhta hai. Naya token dene ke liye counter board padhta hai, `1` jodta hai aur naya number wapas likhta hai. Patients ek saath aate hain, isliye ek board ke liye kai requests saath chalti hain.

**Class `TokenCounter` likho.** `TokenCounter(board)` ek board sambhalta hai. Uska method `async def take(self)` naya token number return karta hai. `await board.read()` board ka number deta hai aur `await board.write(x)` us par `x` likhta hai.

Ek department ke do patients ko ek jaisa token nahi milna chahiye, aur department ke patients ko tokens usi order mein milein jisme unhone maange. **Departments ko ek doosre ka wait nahi karna chahiye.**

Program har department ke liye ek `TokenCounter` banata hai, saari requests input order mein ek saath shuru karta hai, aur ginta hai ki ek hi pal mein zyada se zyada kitne boards update ho rahe the.
