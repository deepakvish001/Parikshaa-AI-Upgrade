Ramesh uncle ko Rampur tehsil office me apne form par ek stamp chahiye. Office me `n` desks hain, `1` se `n` tak numbered. Desk `i` par clerk ya to form par stamp lagata hai, ya ek parchi likhta hai jisme likha hai "desk `next[i]` par jao". Jis desk par `next[i] = 0` hai, wo form par stamp lagata hai.

Ramesh uncle desk `s` se shuru karte hain aur hamesha wahin jaate hain jahan parchi kehti hai. Ya to koi desk unke form par stamp laga deta hai aur visit khatam ho jaati hai, ya parchiyan unhe gol-gol ghumaati hain, aur kisi pal wo aise desk par pahunchte hain jahan wo pehle ja chuke hain.

Kai desks ek hi desk par bhej sakte hain, aur ek desk khud par wapas bhi bhej sakta hai.

**Har visit ke liye wo pehla desk print karo jis par Ramesh uncle doosri baar pahunchte hain. Agar kisi desk ke dohrane se pehle koi desk unke form par stamp laga de, to `-1` print karo.**

Ek function `firstRepeat(nxt, s)` likho (Python aur C me: `first_repeat`) jo `s` se links follow kare aur wo desk lautaye, ya `-1`. Size `n + 1` ka ek `seen` array rakho: har desk par pahunchte hi use mark karo, aur pehle se marked pehle desk par ruk jao. Links asli pointers ya references ho sakte hain, ya array `nxt` jaise input deta hai, jahan `0` `nullptr` / `null` ka kaam karta hai.

> **Note:** Dohraya gaya desk hamesha `s` nahi hota. Raasta pehle kuch desks se guzar sakta hai aur uske baad hi doosre desks ke beech ek loop me gir sakta hai. Jawab wo desk hai jahan raasta pehli baar loop me ghusta hai.
