Kendriya Vidyalaya ki science exhibition ke liye Arjun ne bulbs se ek visitor counter banaya. Bulbs ek line me khade hain aur ginti **binary** me dikhate hain: sabse daayan bulb 1 ka hai, uske baad wala 2 ka, phir 4, 8, aur aage aise hi. Jalta bulb matlab 1, bujha bulb matlab 0. Jitne chahiye utne bulbs hain.

Har baar jab ek visitor andar aata hai, ginti **ek step** badhti hai, `x` se `x + 1`. Kuch bulbs badalte hain: jo bhi bulb jalta ya bujhta hai wo **1 flip** hai. Jaise, 3 (`011`) se 4 (`100`) par teen bulbs badalte hain, to wo step 3 flips ka hai. 4 se 5 par sirf ek bulb jalta hai: 1 flip.

Counter ne ek baar `a` dikhaya, aur baad me `b`, beech me sirf ek-ek step ke saath. **Har jode ke liye, counter ke `a` se `b` tak jaate hue hue kul flips print karo.** Agar `a = b`, to koi step nahi hua aur jawab `0` hai.

Ek function `flipsFromZero(n)` likho (Python aur C me: `flips_from_zero`) jo 0 se `n` tak ke flips lautaye, aur jawab ke liye use use karo.

Ginti bahut badi hai: `b` `10^18` ho sakta hai, to lagbhag `10^18` steps ho sakte hain. Unhe ek-ek karke karna bahut slow hai, aur jawab ke liye 64-bit integer chahiye (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
