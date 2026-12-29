**Theek `t` seconds baad har jet ka shade batao.**

Ek line me `n` jets hain, baayein se daayein `1` se `n` tak number. Jet `i` ka ek **shade number** `a[i]` hai.

Har second **saare jets ek hi pal me badalte hain**: har jet `i`, jiske liye `i > s` hai, apne shade aur jet `i - s` ke us second se theek pehle wale shade ka bitwise XOR le leta hai. Pehle `s` jets kabhi nahi badalte.

Function `finalShades(n, s, t, a)` likho (Python aur C me: `final_shades`) jo baayein se daayein `n` shades lautaye.
