Kerala me masala ugaane walon ke ek union ke `n` offices hain. Office `1` head office hai. Baaki har office `v` ek parent office `p_v` ke neeche kaam karta hai, aur `p_v < v`. Kisi office ka **area** wo office khud aur uske neeche ke saare offices hain, kitni bhi gehraai par.

Ek mela aane wala hai. Har office **ek** stall bhej sakta hai ya koi nahi. Office `v` ka stall `g_v` hazaar rupaye ka gain laata hai. Gain negative bhi ho sakta hai: aisa stall kamaai se zyada kharcha karta hai.

Union ne `m` rules banaye hain. Rule `(v, lo, hi)` kehta hai ki office `v` ke area se bheje gaye stalls ki ginti kam se kam `lo` aur zyada se zyada `hi` ho. Ek office ka zyada se zyada ek rule hota hai.

**Bheje gaye stalls ka sabse bada kul gain batao jab saare rules maane jaayein.** Agar koi bhi chunav saare rules nahi maanta to wo batao.

Function `bestStalls(n, parent, gain, lo, hi)` likho (Python aur C me: `best_stalls`) jo sabse bada total lautaye, ya constant `NO_PLAN` jab koi sahi chunav na ho. Bina rule wale office ka `lo = 0` aur `hi = n` hai.
