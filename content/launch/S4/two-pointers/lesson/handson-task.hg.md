Ek sabzi mandi me ek sabziwale ke paas pyaaz ke `n` bags hain. Ek hotel ko theek `x` grams chahiye, aur wo theek 2 bags leta hai. Sabziwala 2 alag bags kitne tareekon se chun sakta hai jinka wazan jud kar `x` ho?

Pehli line par `n` aur `x` padho (1 ≤ n ≤ 2 · 10^5, 2 ≤ x ≤ 2 · 10^9). Phir `n` wazan `a[1..n]` padho (1 ≤ a[i] ≤ 10^9), **kisi bhi kram** me. 1 number print karo: kitne pairs `i < j` ke liye `a[i] + a[j] = x` hai. Koi na ho to 0 print karo.

Bags alag hain chahe unka wazan same ho. To 500 grams ke 3 bags `x = 1000` ke liye 3 pairs banate hain.

3 cheezon par nazar rakho: bags sorted nahi hain, kai bags ka wazan same ho sakta hai, aur jawab 2^31 - 1 paar kar sakta hai.

`7` bags `400 250 600 750 500 500 300` aur `x = 1000` ke liye pairs 250 + 750, 400 + 600 aur 500 + 500 hain, to `3` print karo. `5` bags `4 6 6 4 5` aur `x = 10` ke liye 4 wale 2 bags me se har ek 6 wale 2 bags me se har ek ke saath pair banata hai, to `4` print karo.
