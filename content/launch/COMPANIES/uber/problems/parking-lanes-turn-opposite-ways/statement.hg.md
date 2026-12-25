Ek station ka pickup yard `r` rows aur `c` columns wala grid hai. Har cell me ek cab khadi hai, jo uske number se likhi hai. Yard **ring lanes** se bana hai: ring `0` grid ka bahari border hai, ring `1` andar bache hisse ka border hai, aur aise hi aage.

Signal hara hote hi har ring apni cabs ko ring ke saath `k` cells aage badhati hai:

- rings `0, 2, 4, ...` **clockwise** chalti hain (upar wali side par, right ki taraf),
- rings `1, 3, 5, ...` **anticlockwise** chalti hain.

Sabse andar ka hissa **ek hi row ya ek hi column** ho sakta hai. Wo strip lane nahi, dead end hai, isliye uski cabs **nahi hilti**.

**Move ke baad wala yard print karo.**

Function `turnLanes(yard, k)` likho (Python aur C me: `turn_lanes`) jo grid ko badal kar lautaye (C aur C++ use wahi badal sakte hain).
