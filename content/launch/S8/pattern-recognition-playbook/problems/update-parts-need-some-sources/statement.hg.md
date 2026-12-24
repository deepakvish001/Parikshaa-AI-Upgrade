Phone ke update me `n` parts hain, 1 se `n`. Part `i` download hone me `t[i]` seconds leta hai. Uske paas **source parts** ki ek list hai aur ek number `k[i]`.

Part `i` ka download tab shuru ho sakta hai jab uske sources me se **koi bhi `k[i]`** download ho chuke hon. Baaki se farak nahi padta. `k[i] = 0` ho to second 0 par shuru ho sakta hai. Wo sabse pehle mumkin second par shuru hota hai, aur ek saath jitne chaho parts download ho sakte hain.

Sources gol ghoom bhi sakte hain. Jo part kabhi shuru hi na ho sake, wo adhoora rehta hai.

**Aakhri part kis second par khatam hota hai, batao. Koi part kabhi khatam na ho sake to jawab `-1` hai.**

Function `finishTime(t, k, sources)` likho (Python aur C me: `finish_time`) jo ye lautaye. `sources[i]` part `i + 1` ke sources ki list hai.
