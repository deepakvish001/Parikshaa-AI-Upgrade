## Samasya

**Har paheli ke liye list ke fit hone wale words gino.**

```text
Input     Output
5 2       4 1
net
pet
pen
sea
moon
entspoa
moaners
```

`entspoa` ka pehla letter `e` hai. `net`, `pet`, `pen` aur `sea` sirf chalne wale letters use karte hain aur unme `e` hai, to ginti 4 hai. `moaners` ke liye sirf `moon` me `m` hai, to ginti 1 hai.

## Samasya samjho

- Word ke letters ka sirf set matter karta hai, order ya repeat nahi.
- Paheli ka pehla letter word me hona hi chahiye.
- Copies aur same letters wale words sab gine jaate hain.

> **Note:** Paheli me sirf 7 letters hain, to bahut kam letter sets usme kabhi fit ho sakte hain.

## Hal tak pahuncho

### Example 1: ek set, kai words

Words `aa`, `ab`, `ba`, `c` aur paheli `abdefgh` lo. Masks hain {a} ek baar, {a, b} do baar aur {c} ek baar. Paheli ko `a` chahiye, to {a} aur {a, b} jodte hain: 1 + 2 = 3.

**Kyun ye example?** Do alag words ka mask ek hai, aur ek word sirf pehle letter se bana hai. Dono aasani se chhoot jaate hain.

### Brute force

Har paheli ko har word se check karo. 50000 words aur 5000 paheliyon par ye 250 million checks hain, Python me bahut slow.

### Optimal

Har word ka 26-bit mask banao aur har mask ke words gino. Word tab fit hai jab mask me pehla letter ho aur wo paheli ke letters ke andar ho. Aise masks hain pehla letter plus baaki chhe ka koi submask. `sub = (sub - 1) & others` un saare 64 par jaata hai. Har ek ki rakhi ginti jodo aur khaali submask ke baad ruko.

## Code likho

Input padho, `countWords` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-seven-letter-puzzle-wo-run]]

Time complexity O(L + 64 · 7 · p), L is the total length of the words hai aur extra space O(w) hai.

Aam galti: `while sub` wala loop, jo khaali submask chhod deta hai aur `aa` jaise words kho deta hai.

**Jab sawaal ki ek taraf bahut chhoti ho, to uske chalne wale sab cases banao aur lookup karo.**
