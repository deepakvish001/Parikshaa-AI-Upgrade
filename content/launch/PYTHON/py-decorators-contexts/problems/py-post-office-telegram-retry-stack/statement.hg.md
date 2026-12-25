Ek post office kharab line par telegram bhejta hai. Bhejna `LineBusy`, `LineDown` ya `BadAddress` se fail ho sakta hai.

**`retry(times, on)` likho, jo function ke upar `@retry(3, on=LineBusy)` ki tarah lage.**

- Decorated function ki ek call original ko kul `times` baar se zyada nahi bulati, aur pehli safal call ka result return karti hai.
- Dobara koshish sirf us error ke baad hoti hai jo `on` se match kare. `on` ek error class ya classes ka tuple hai, jaise `except on` mein.
- Koi aur error turant aage jaati hai.
- Jab aakhri koshish bhi fail ho, to wahi error aage jaati hai.
- Har nayi call phir `times` koshishon se shuru hoti hai.
- Saare positional aur keyword arguments original tak pahunchte hain.
- Decorated function original ka naam aur docstring rakhta hai.

Aas paas ka program likha hua hai. Har job mein wo `send` function ko zero se teen `retry` layers mein lapetta hai. Pehli likhi layer function ke sabse upar wali hai, yaani sabse bahar wali. Phir wo wrapped function ko kai baar bulata hai. Script batati hai ki har asli koshish kya karegi; har job ki script nayi shuru hoti hai, aur script khatam hone ke baad har koshish safal hoti hai.
