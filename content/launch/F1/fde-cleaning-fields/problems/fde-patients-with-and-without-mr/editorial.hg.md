## Samasya

**Naam likhne ke har tareeke ko ek roop mein lao, taaki ek jaise naam ek jaise dikhein.**

```text
Input
1
{"names": ["MR. RAMESH KUMAR", "ramesh   kumar", "Shri Ramesh Kumar", "dr.s.k.VERMA", "RK nair"]}

Output
{"tidy": ["Ramesh Kumar", "Ramesh Kumar", "Ramesh Kumar", "S K Verma", "R K Nair"]}
```

Ramesh Kumar ke teen roop ek hi text dete hain, aur initials wale do naamon mein har initial ke baad space aata hai.

## Samasya samjho

- Dot yahan sirf ek tarah ka space hai.
- Titles sirf shuruaat se hat-te hain, aur sirf poore word ke roop mein.
- Jude hue initials ki pehchaan ye hai ki unme vowel nahi hota.

> **Note:** Asli naam bhi rakho. Saaf roop milane ke liye hai. Bill par wahi dikhe jo patient ne likha.

## Hal tak pahuncho

### Example 1: `SMT.  PV  NAIR-RAO`

Words hain `smt`, `pv` aur `nair-rao`. Pehla title hai, hat jaata hai. `pv` mein do consonants hain, uske `p` aur `v` ban jaate hain. `nair-rao` mein hyphen ke baad wala letter bhi bada hota hai. Nateeja `P V Nair-Rao` hai.

**Kyun ye example?** Isme har rule ek baar lagta hai, aur phir bhi haath se ho jaata hai.

### Brute force

Letters ek-ek karke padho, words jodo, aur agle bade letter ka flag rakho. Chalta hai, par har rule loop mein ghul jaata hai.

### Optimal

Sab chhote letters karo aur ek baar split karo. Pehle word par `while` titles hatata hai. Doosra chakkar initials kholta hai, aur `title()` bade letters likhta hai, `'` aur `-` ke baad bhi.

## Code likho

Input padho, `tidy_name` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c) per name, c letters hai aur extra space O(c) hai.

Aam galti: Text par `replace("mr", "")` chalana. Kisi ko pata nahi chalta, jab tak Mridula phone karke na pooche ki Idula kaun hai.

**Naam ko words ki list ki tarah saaf karo, letters ki line ki tarah nahi.**
