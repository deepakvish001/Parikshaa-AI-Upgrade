## Samasya

**Roll numbers `1` se `n` tak ek line me print karo, beech me comma aur space, aur aakhri number ke baad koi separator nahi.**

```
Input:
5

Output:
1, 2, 3, 4, 5
```

5 numbers hain aur 4 separator. Line `5` par khatam hoti hai, `5, ` par nahi.

## Samasya samjho

Turant code par mat koodo. Ye chapter ka sabse aasan sawaal lagta hai, aur isi wajah se kaam ka hai. Jawab saaf hai. Chhupa sawaal ye hai: line banate waqt computer kitna kaam karta hai?

> **Note:** Interview me "list print karo" wala sawaal aksar do cheezein jaanchta hai: exact output format, aur ye ki tum apni bhasha me string banane ki keemat jaante ho ya nahi.

Statement ko tod kar dekho:

- **Numbers `1` se `n` tak, kram se.** Na sorting, na gap.
- **Beech me `, `.** Ye 2 characters hain: pehle comma, phir space.
- **Aakhri number ke baad koi separator nahi.** Judge line ko exact compare karta hai, isliye `1, 2, 3, ` galat hai.

Hal pata nahi, par dhaancha pata hai:

```
line(n) -> "1, 2, ..., n"
```

### Input ke sawaal

- `n` kitna bada ho sakta hai? **10^5 tak.**
- Kya `n` 1 ho sakta hai? **Haan.** Tab line bas `1` hai.

### Output ke sawaal

- Line kitni lambi hai? Har number me zyada se zyada 6 digit hain, plus separator ke 2 characters. `n = 10^5` par line me 688893 characters hain. Ye bada hai, par memory me aaram se aata hai.
- Kitne separator? Theek `n − 1`, har padosi jode ke beech ek.

Ab input, output aur do khatre pata hain: format (end me separator nahi) aur lambi line banane ki keemat.

## Hal tak pahuncho

Chalo kuch examples haath se karte hain.

**Example 1:** `n = 1` → `1`.

**Kyun ye example?** Isme zero separator hain. Jo program hamesha comma jodta hai, wo sabse pehle yahin fail hota hai.

**Example 2:** `n = 5` → `1, 2, 3, 4, 5`.

**Kyun ye example?** Ye niyam dikhata hai: 5 numbers, 4 separator. Separator numbers ke *beech* rehta hai, har number ke baad nahi.

**Example 3:** `n = 12` → `1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12`.

**Kyun ye example?** Ab pieces ki lambai alag hai (1 aur 2 digit), isliye line ko characters ke fixed pattern se nahi bana sakte. Har number ko text me badalna padega.

Separator lagane ke do saaf tareeke hain:

- `, ` ko pehle number ke alawa har number se **pehle** lagao.
- Ya saare pieces ek list me rakho aur unhe `, ` se **join** karo. Join separator sirf pieces ke beech lagata hai.

Dono se `n − 1` separator milte hain. Ek lalchane wala teesra tareeka hai har number ke baad `, ` likhna aur umeed karna ki aakhri wala kisi ko nahi dikhega. **Lekin ye galat jawab deta hai!** `n = 5` par ye `1, 2, 3, 4, 5, ` print karta hai. Judge exact compare karta hai, isliye extra comma aur space poori line ko galat bana dete hain.

### Brute force

Sabse seedha idea hai ek string badhate jaana:

```
s = ""
for i in 1..n:
    if i > 1: s = s + ", "
    s = s + text(i)
print s
```

Output sahi hai. Time sahi nahi. Java me `String` kabhi badal nahi sakti. To `s = s + x`, `s` me kuch nahi jodta; wo ek bilkul nayi string banata hai aur har purana character usme copy karta hai, phir `x` jodta hai.

Chalo copying gino. Jab line `L` characters lambi hai, ek aur `+` lagbhag `L` characters copy karta hai. Line 2 · 10^5 jodon me 0 se 688893 characters tak badhti hai, to average copy final lambai ka lagbhag aadha hai. Kul milakar lagbhag 7 · 10^10 characters copy hote hain. Memory copy tez hai, par itni tez nahi: humne chala kar dekha, `n = 10^5` ne 2 ki limit ke saamne lagbhag 12 second liye. Verdict Time Limit Exceeded.

> **Note:** Agar kul lambai `L` ki line ek na badalne wali string me `k` jodon se banti hai, to keemat lagbhag `k · L / 2` hai. Yahan dono `n` ke saath badhte hain, isliye keemat O(n²) hai, jabki code me sirf ek loop hai.

Is sawaal ka sabak yahi hai: **ek loop ka matlab hamesha O(n) nahi.** Loop ki har line ke andar chhupa kaam bhi gino.

### Optimal

Aisa buffer lo jo apni jagah par badh sake:

- **Java:** `StringBuilder`. `append` end ki khaali jagah me likhta hai. Jab jagah khatam hoti hai, wo apna size double karta hai aur ek baar copy karta hai. Doubling ka matlab har character average me bas kuch hi baar copy hota hai, isliye poora build O(L) hai.
- **C++:** ek `std::string` aur `+=`. Ye bhi khaali jagah ke saath apni jagah par badhti hai. Par `s = s + x` har baar nayi string banata hai, jo Java wale jaal jitna hi dheema hai. Pehle `reserve` call karne se dobara badhna bhi khatam.
- **Python:** pieces ko list me rakho aur ek baar `", ".join(parts)` call karo. Python strings bhi badal nahi sakti. CPython kabhi kabhi `s += x` ko tez bana deta hai, par ye ek interpreter ki detail hai, vaada nahi.
- **JavaScript:** ek array aur `join(", ")`.

Phir line **ek baar** print karo. Laakhon chhote prints bhi dheeme hain, kyunki har print call ki apni keemat hai.

## Code likho

Code se pehle sanity checks:

- Kya `n = 1` par bas `1` print hota hai, bina comma?
- Kya separator theek 2 characters hai, `,` aur phir space?
- Kya line badhte buffer (`StringBuilder`, `std::string` aur `+=`, list) me bani hai, `s = s + x` se nahi?
- Kya line ek baar print hoti hai, aur uske baad ek newline?

[[code-tabs]]

> **Note:** C++ aur Java code me `if (i > 1)` pehle number ke alawa har number se pehle separator lagata hai. Python code me `join` wahi kaam karta hai.

## Jaancho aur seekho

Chalo Python code ko `n = 5` par chalate hain aur pieces judte hue dekhte hain.

[[visual:roll-call-dry-run]]

**Time complexity (samay):** O(L), jahan `L` line ki lambai hai. Har number me zyada se zyada 6 digit hain, to `L` zyada se zyada 8 · n hai, yaani ye O(n) hai.

**Space complexity:** line ke liye O(L), `n = 10^5` par lagbhag 0.7 MB.

Dilchasp observations:

- **Chhupa kaam bhi kaam hai.** `s = s + x` 1 kadam dikhta hai par asal me `len(s)` kadam hai.
- **Buffer ko double karna hi trick hai.** Fixed amount se badhana phir se O(n²) hota; double karke badhane se kul O(n) rehta hai.
- **Exact output jawab ka hissa hai.** Ek extra comma sahi algorithm ko galat submission bana deta hai.

Aam galtiyan:

- Aakhri number ke baad `, `.
- Java loop me `String s += ...` (Time Limit Exceeded).
- Har number apne alag print call se print karna, jo Java me aur bina fast I/O ke C++ me dheema hai.

Is chapter ke related sawaal: `running-best-score` (ek aur lambi output line jo ek baar banti hai) aur `loop-shape-counter` (loop ke kaam ki ginti).

Interview follow-ups:

- Agar aakhri jode ka separator alag ho, jaise `1, 2, 3 and 4`? Pehle `n − 1` pieces ko `, ` se join karo, phir ` and ` aur aakhri piece jodo.
- Agar numbers ulte kram me print karne hon? Wahi buffer, loop `n` se 1 tak.

**Revision card:** separator pehle piece ke alawa har piece se pehle; badhte buffer me banao; ek baar print karo.

**Ek loop bhi O(n²) ho sakta hai: sirf lines nahi, har line ke andar ka kaam gino.**
