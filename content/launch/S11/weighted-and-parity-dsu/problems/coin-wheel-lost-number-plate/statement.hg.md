Ek coin museum apne coins ek gol wheel par dikhata hai. Wheel par circle me `K` slots hain, clockwise number kiye hue, aur do coins ek hi slot me ho sakte hain. Jis brass plate par `K` likha tha wo kho gayi hai. `n` coins hain, aur tum purani guide book ki `q` lines padhte ho:

- `1 a b d` ek note hai: coin `a` ke slot se `d` steps clockwise chalo to coin `b` ke slot par pahunchoge. Ye steps wheel ke kai chakkar bhi laga sakte hain.
- `2 a b` ek sawaal hai: coin `a` se coin `b` tak kitne steps hain?

Har note sach hai. Sirf ab tak padhi hui lines use karo.

**Har note ke baad sabse bada `K` print karo jo saare notes par fit baithe, ya `0` agar koi sabse bada nahi hai. Har sawaal ke liye steps print karo, ya `?` agar notes dono coins ko link nahi karte.**

Do coins linked hain agar notes ki ek chain unhe jodti hai. Jab koi sabse bada `K` nahi hai, to chain se ek seedha number of steps milta hai (chain ke ulte chala step minus ginta hai); wahi number print karo, jo negative bhi ho sakta hai. Warna sabse bada `K` lo aur `0` se `K - 1` tak ke clockwise steps print karo.

Function `wheelLog(n, lines)` likho (Python aur C me: `wheel_log`) jo output lines text ke roop me lautaye.
