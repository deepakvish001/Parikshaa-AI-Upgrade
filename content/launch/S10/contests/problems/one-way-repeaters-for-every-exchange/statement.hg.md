`n` mobile towers `n - 1` links se is tarah jude hain ki kisi bhi do towers ke beech theek ek raasta hai.

Company apna **exchange** ek tower par banayegi. Signal sirf exchange se **door** ki taraf jaata hai, wapas uski taraf kabhi nahi. Exchange wala tower aisa signal bhejta hai jo aage ke zyada se zyada `R` links tak ke har tower tak pahunchta hai. Baaki towers ko cover karne ke liye company towers par **repeaters** laga sakti hai. Repeater ki apni power aur feed hoti hai: wo apne tower ko aur exchange se aur door jaate raaston par zyada se zyada `R` links tak ke har tower ko naya signal bhejta hai.

Tower cover hai agar exchange ya koi repeater is tarah us tak pahunchta hai.

**`1` se `n` tak exchange tower ki har choice ke liye batao ki saare towers cover karne ko kam se kam kitne repeaters chahiye.** Exchange khud repeater me nahi gina jaata.

Function `repeaterCounts(n, R, links)` likho (Python aur C me: `repeater_counts`) jo `n` jawab lautaye.
