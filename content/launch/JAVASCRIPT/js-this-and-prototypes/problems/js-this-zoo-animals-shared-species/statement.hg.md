Zoo har species ke liye ek object rakhta hai. Usme `sound`, kilo mein `meal` aur methods `feed()` aur `speak()` hain. Chaar hain: `1` lion, `2` peacock, `3` elephant aur `4` cub. Cub object khud lion par bana hai: uske paas sirf apna `meal` hai, baaki sab wo lion se leta hai.

**Function `adopt(species, name)` likho.** Ye naya animal object return karta hai jiska **prototype `species` ho**, aur jisme theek do own properties hon: `name`, aur `eaten` jo `0` ho.

Species ki koi cheez animal mein copy nahi hoti. Isliye jab zoo baad mein kisi species ka `sound` badalta hai, to us par bane har animal mein naya sound dikhta hai. Ek animal ko apna `meal` bhi mil sakta hai, jo sirf usi ko badalta hai.

`feed()` meal ko `eaten` mein jodta hai. `speak()` name, sound aur animal ki own properties ki ginti return karta hai.
