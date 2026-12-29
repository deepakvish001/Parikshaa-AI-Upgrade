`r` rows aur `c` columns ka grid **rings** se bana hai: ring `0` bahari border hai, ring `1` andar bache hisse ka border, aur aage. **Har ring ki values ko ring ke saath `k` cells badhao aur grid print karo.**

- Rings `0, 2, 4, ...` **clockwise** chalti hain (upar wali side par right ki taraf).
- Rings `1, 3, 5, ...` **anticlockwise** chalti hain.
- Sabse andar ka hissa **ek hi row ya ek hi column** ho sakta hai. Wo ring nahi hai, isliye **nahi hilta**.

Function `turnLanes(yard, k)` likho (Python aur C me: `turn_lanes`) jo grid ko badal kar lautaye (C aur C++ use wahi badal sakte hain).
