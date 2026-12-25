Mele me `n` fountain jets ki ek line chal rahi hai, baayein se daayein `1` se `n` tak number. Jet `i` ek **shade number** `a[i]` se chamakta hai.

Har second **saare jets ek hi pal me badalte hain**: har jet `i`, jiske liye `i > s` hai, apne shade aur jet `i - s` ke us second se theek pehle wale shade ka bitwise XOR le leta hai. Pehle `s` jets kabhi nahi badalte.

**Theek `t` seconds baad har jet ka shade batao.**

Function `finalShades(n, s, t, a)` likho (Python aur C me: `final_shades`) jo baayein se daayein `n` shades lautaye.
