Hangar ke fuel bowser par ek meter hai jisme **19 digits** hain. Wo hamesha saare digits dikhata hai, aage ke zeros bhi. Har digit 7 chhote lamps se banta hai, jinke naam `a` se `g` hain, aur har number theek ye lamps jalata hai:

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| jale lamps | abcdef | bc | abdeg | abcdg | bcfg | acdfg | acdefg | abc | abcdefg | abcdfg |

Lamp sirf us pal ghista hai jab wo **bujhe se jala** hota hai. Fuel bharte waqt meter ek-ek litre karke `L` se `R` tak ginta hai.

**Har refill ke liye batao ki meter ke `L` se `R` tak ginne ke dauraan kitni baar koi lamp bujhe se jala hua.** Saare 19 digits ko jodo. Jo lamp `L` dikhate waqt pehle se jale hain, wo nahi gine jaate.

Function `lampsLit(L, R)` likho (Python aur C me: `lamps_lit`) jo ye ginti lautaye.
