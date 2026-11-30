Meena Nashik me apne school ke annual fest ka name board bana rahi hai. Uske paas lakdi ki letter tiles hain, har tile par ek letter. Kuch tiles par **same letter** hai, aur same letter waali do tiles bilkul ek jaisi dikhti hain.

Wo har wo word dekhna chahti hai jo **saari** tiles ko ek line me rakh kar ban sakta hai. Do lines **same word** hain agar unme same letters same kram me dikhte hain, chahe tiles badal di gayi hon. Jaise, tiles `a a b` ke saath, lines "pehla a, doosra a, b" aur "doosra a, pehla a, b" dono word `aab` hi hain.

**Saari tiles use karne waala har alag word dictionary order me print karo, aur phir alag words ki ginti.**

- Har word apni line par print karo.
- Words **dictionary order** me aate hain: `aab`, `aba` se pehle aata hai, aur `aba`, `baa` se pehle.
- Words ke baad ek line me unki ginti print karo.

Ek recursive function `buildArrangements(a, used, cur, out)` likho (Python aur C me: `build_arrangements`) jo **sorted** tiles `a` par kaam karta hai:

- `used[i]` batata hai ki tile `i` pehle se `cur` me hai ya nahi;
- base case hai "har tile rakh di gayi": `cur` ek word hai, use save karo;
- warna `i` ko `0` se `n − 1` tak loop karo aur free tile `a[i]` ko agli seat me try karo. Tile `i` ko skip karo jab `i > 0`, `a[i] = a[i − 1]` aur tile `i − 1` abhi used **nahi** hai.

Word me zyada se zyada 9 letters hain aur zyada se zyada 70000 alag arrangements.
