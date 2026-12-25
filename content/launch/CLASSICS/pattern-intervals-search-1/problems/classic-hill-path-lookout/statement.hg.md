Kotri ka dakiya ek pahadi raaste par chalta hai jisme `n` patthar hain, shuru se `1` se `n` tak number kiye hue. Patthar `i` ki unchai `height[i]` hai. Raasta kai baar upar-neeche hota hai, aur **do padosi pattharon ki unchai kabhi barabar nahi hoti**.

Use ek **nigrani wale patthar** par aaraam karna hai: aisa patthar jo apne har padosi patthar se strictly uncha ho. Raaste ke dono siron ke bahar zameen be-hisaab neeche gir jaati hai, isliye pehle aur aakhri patthar ko sirf apne ek padosi se uncha hona hai.

**Kisi bhi ek nigrani wale patthar ka number batao.** Patthar naapna dheema kaam hai, isliye tumhare function ko sirf `O(log n)` unchaiyan padhni chahiye.

Function `peakStone(n, height)` likho (Python aur C me: `peak_stone`) jo ek nigrani wale patthar ka number (1 se) lautaye.
