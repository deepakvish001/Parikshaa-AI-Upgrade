Kiran Pune me har subah walk karti hai, aur uska phone n dinon ke steps log karta hai. Wo asli progress dekhna chahti hai. **Din ke un pairs i < j ko gino jahan din j me din i se theek d zyada steps hain.** Baad wala din hi zyada steps wala hona chahiye.

Pehli line me `n` aur `d` hain (1 ≤ n ≤ 2·10^5, 0 ≤ d ≤ 10^9). Doosri line me `n` step counts hain, har ek 0 se 10^9 tak. 1 number print karo: pairs ki ginti. Ye 2147483647 se bada ho sakta hai, to ise `long` me rakho.

`d = 500` aur steps `7200 8000 7700 7700 8200 8200 7500` ke liye din 1 din 3 aur 4 ke saath pair banata hai (7200 se 7700), aur din 3 aur 4 me se har ek din 5 aur 6 me se har ek ke saath (7700 se 8200). 6 print karo. `d = 0` aur `6000 9000 6000 6000 9000` ke liye 6000 wale 3 din 3 pairs banate hain aur 9000 wale 2 din 1. 4 print karo.

Brute force har pair jaanchta hai: O(n²), 2·10^5 dinon ke liye bahut dheema. Iski jagah complement lo. Aaj ke count x ke liye kaunsa pichhla count theek d chhota hai? Pehle use dhoondho, phir aaj ko map me daalo. d = 0 ka dhyaan rakho: koi din kabhi khud se pair na bane. Starter input padhta hai aur `pairs` print karta hai; loop bharo.
