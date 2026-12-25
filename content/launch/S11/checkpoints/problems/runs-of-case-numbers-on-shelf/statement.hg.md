Ek evidence warehouse me ek lambi shelf par `n` boxes hain. Box `i` par case number `a_i` likha hai. Kai boxes ek hi case ke ho sakte hain.

Ek officer `q` sawal poochta hai. Har sawal position `l` se position `r` tak ke boxes chunta hai. Wo wahan mile case numbers ek-ek baar likhta hai aur sort karta hai. Jo numbers bina gap ke ek ke baad ek aate hain wo ek **run** banate hain. Jaise numbers `2, 3, 4, 7, 9, 10` se 3 runs bante hain: `2-4`, `7` aur `9-10`.

**Har sawal ke liye runs ki ginti batao.**

Sawal lock kiye hue hain. Sawal `j` do numbers `x_j` aur `y_j` ke roop me diya jaata hai. `last` sawal `j - 1` ka jawab hai, aur pehle sawal ke liye `0`. Tab `l = ((x_j + last) mod n) + 1` aur `r = ((y_j + last) mod n) + 1` lo. Agar `l > r` ho to dono ko swap karo.

Function `countRuns(a, x, y)` likho (Python aur C me: `count_runs`) jo jawab order me lautaye.
