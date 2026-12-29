Digits wale tree ke wo root-to-leaf paths gino jinke digits ko palindrome me jamaya ja sake. `n` dabbe hain. Dabba `1` darwaze par hai, aur baaki har dabba `i` ek dabbe `up[i]` ke baad rakha gaya hai. Har dabbe par `0` se `9` tak ka ek digit hai.

**Trail** dabba `1` se shuru hoti hai aur darwaze se door chalti hai, jab tak aisa dabba na aaye jiske baad koi dabba nahi.

Trail **mirror trail** hai agar uske digits ko kisi aise kram me rakha ja sake jo dono taraf se same padha jaaye. Kram kaise bhi badal sakte ho, par har digit use karna hai.

**Mirror trails gino.**

Function `mirrorTrails(n, digit, up)` likho (Python aur C me: `mirror_trails`) jo ye ginti lautaye.
