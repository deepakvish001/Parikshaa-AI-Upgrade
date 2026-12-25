Cricket academy apni bowling machine ek baar mein ek practice ke liye deti hai. Har practice mein teen functions hain, aur har ek turant ya promise ke saath jawab de sakta hai:

- `take()` machine ke number ka promise return karta hai. Wo reject kar sakta hai.
- `job(number)` batting practice hai. Wo value ya promise return karta hai, ya throw karta hai.
- `give(number)` machine wapas rakhta hai. Wo value ya promise return karta hai, ya throw karta hai.

**`useMachine(take, job, give)` likho,** jo ek practice ka promise return kare.

- Machine lo, phir uske number ke saath job chalao.
- Agar machine le li gayi, to usi number ke saath `give` ko theek ek baar call karo, **job khatam hone ke baad**, chahe job kaise bhi khatam hui ho.
- Jab tak `give` ka return kiya kaam khatam na ho, settle mat karo.
- Result job ka outcome hai. `give` jo return kare wo ignore hota hai. Par agar `give` throw ya reject kare, to result uske reason ke saath rejected hai.
- Agar `take` reject kare, to aur kuch call mat karo aur uske reason se reject karo.
