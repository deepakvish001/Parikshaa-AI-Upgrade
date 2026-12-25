Lottery printer ek lambi roll banata hai jisme `n` numbers hain, `a[1]` se `a[n]` tak, isi order me. Roll ki ek ya zyada positions chunkar unke numbers baayein se daayein padhne par ek **strip** banti hai. Positions ka paas-paas hona zaroori nahi.

Strip **lucky** hai agar strip ke har do padosi numbers ka fark kam se kam `D` ho.

**Alag-alag lucky strips gino.** Strips ko number list ki tarah compare karte hain: jo do strips ek jaisi padhi jaati hain wo ek hi strip hain, chahe positions alag hon. Ginti ko `1000000007` se modulo karke print karo.

Function `countStrips(n, D, a)` likho (Python aur C me: `count_strips`) jo ise lautaye.
