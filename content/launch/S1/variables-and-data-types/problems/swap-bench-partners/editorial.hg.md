## Samasya

**Bench 1 aur bench 2 ke do students jagah badalte hain. Roll number pehle se `bench1` aur `bench2` me hain. Ek `temp` variable se dono variables swap karo aur `bench1 bench2` chhapo.**

```text
Input:  12 37
Output: 37 12
```

Swap se pehle bench 1 par 12 hai aur bench 2 par 37. Swap ke baad bench 1 par 37 hai aur bench 2 par 12.

## Samasya samjho

Ye bahut aasaan lagta hai. Isi liye ye kaam ka hai: ye dikhata hai ki assignment asal me kaise kaam karta hai, ek-ek kadam karke.

**Input.** Ek line me do poore numbers. Starter ne inhe pehle hi `bench1` aur `bench2` me padh liya hai.

- Kya roll number 0 ho sakta hai? **Nahi.** Har ek 1 se 1000 tak hai.
- Kya dono numbers barabar ho sakte hain? **Nahi.** Ye do alag students hain.
- Kya `int` inhe rakh leta hai? **Haan.** 1000 to 2147483647 se bahut chhota hai.

**Output.** Ek line: `bench1` ki nayi value, ek space, `bench2` ki nayi value.

**Process.** Sawaal asli swap maangta hai. Code chalne ke baad variable `bench1` me doosra number hona chahiye. Chaalaki se ulte kram me chhapna yahan ka sabak nahi hai. Dabbon ko badalna sabak hai.

> **Note:** Variable ek dabba hai jo ek waqt me ek hi value rakhta hai. Jab aap `bench1 = bench2` likhte ho, `bench1` ki purani value hamesha ke liye chali jaati hai. Poore sawaal me ye tasveer dimaag me rakho.

Details jaanne se pehle solution ki shakal ye hai:

```text
READ bench1, bench2      (already done by the starter)
SWAP bench1 and bench2
PRINT bench1, " ", bench2
```

Asli sawaal bas itna hai ki beech wali line kaise likhein.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `12 37` → `37 12`

Kyun ye example? Ye sample hai. Ye aam case dikhata hai: do chhote numbers jo jagah badalte hain.

**Udaharan 2:** `1 1000` → `1000 1`

Kyun ye example? Isme sabse chhota aur sabse bada roll number hai. Output line lambi ho jaati hai, par kadam wahi rehte hain.

**Udaharan 3:** `8 3` → `3 8`

Kyun ye example? Ye wo test hai jo neeche ke dono galat ideas pakadta hai. 2-kadam swap `3 3` chhaapta hai, aur purane kram me chhapna `8 3` deta hai.

**Udaharan 4:** `7 70` → `70 7`

Kyun ye example? Ek number doosre ki shuruaat jaisa dikhta hai. Ye yaad dilata hai ki beech ka space zaroori hai, aur judge poori line milaata hai.

Dry run me hum Udaharan 1 follow karenge, kyunki ye wo sample hai jo aap dekh sakte ho.

**Observations.**

- Swap ke baad har variable me wo value hoti hai jo pehle doosre me thi.
- Dabba sirf apni latest value rakhta hai. Isliye do purani values me se ek ko mitne se pehle kahin copy karna padega.
- Na koi faisla chahiye, na koi loop. Kaam fixed kadmon ka hai.

### Brute force

Sabse seedha tareeka variables ko badalta hi nahi. Dono numbers ko 2 seat wali ek list me rakho, phir list ko doosre sire se padh kar nayi seating banao.

```text
seats ← [bench1, bench2]
after ← [seats[1], seats[0]]
PRINT after[0], " ", after[1]
```

Ye sahi line chhaapta hai. Par ye asli skill se bachta hai. Bade program me aage ki lines `bench1` use karengi aur usme naya number expect karengi. List ki ye chaal sirf jawab chhaapti hai, unki madad nahi karti. Hum chahte hain ki dabbe khud badlein.

### Optimal

Ye wo pehla idea hai jo lagbhag har koi try karta hai:

```text
bench1 ← bench2
bench2 ← bench1
```

**Ek galat raasta.** Ise `12 37` ke saath follow karo. Pehli line ke baad `bench1` 37 hai. 12 chala gaya. Doosri line `bench1` ko `bench2` me copy karti hai, par `bench1` to pehle hi 37 hai. To dono dabbon me 37 hai, aur program `37 37` chhaapta hai. Seekh: **assignment purani value mita deta hai, isliye overwrite karne se pehle use bacha lo.**

Hal ek teesra dabba hai. Asli classroom socho. Row patli hai, isliye do students ek doosre ke paas se nahi nikal sakte. Ek student pehle bahar aisle me khada hota hai. Doosra us taraf chala jaata hai. Phir pehla baith jaata hai. Aisle hi `temp` hai.

```text
temp   ← bench1      (keep a copy of 12)
bench1 ← bench2      (bench1 becomes 37)
bench2 ← temp        (bench2 gets 12 back)
PRINT bench1, " ", bench2
```

Har line ek dabba padhti hai aur ek dabba likhti hai. Kuch nahi khota, kyunki jo ek value overwrite hoti hai (`bench1` me 12) wo pehle copy ho chuki thi.

**Ek aur galat raasta.** Kuch learners sahi swap karte hain aur phir `bench2` pehle chhaap dete hain, kyunki expected output "ulta dikhta hai". Isse jawab wapas `12 37` ho jaata hai. Asli swap ke baad variables ko unke normal kram me chhapo: pehle `bench1`, phir `bench2`.

> **Note:** 3 lines ka kram zaroori hai. Agar `bench1 = bench2` ko `temp = bench1` se pehle likh diya, to `temp` 12 nahi, 37 bachata hai, aur aap wapas galat jawab par ho. Hamesha pehle bachao.

## Code likho

Agar trace aur pseudocode saaf hain, to code 3 chhoti lines aur ek print hai. Submit se pehle ye check karo:

- Kya swap ki pehli line `temp = bench1` hai, kuch bhi badalne se pehle?
- Kya `bench2` ko value `temp` se mil rahi hai, `bench1` se nahi?
- Kya main swap ke baad pehle `bench1` aur phir `bench2` chhaap raha hoon?
- Kya dono numbers ke beech bilkul ek space hai?
- C++ aur Java me, kya maine `temp` ko type ke saath, `int temp = bench1;`, sirf ek baar declare kiya?

[[code-tabs]]

> **Note:** Python me aage aap `bench1, bench2 = bench2, bench1` dekhoge. Ye chalta hai, par temp wala dabba aapse chhupa deta hai. Pehle 3-kadam wala version seekho. C++ aur Java interview me ise haath se likhna expect kiya jaata hai.

## Jaancho aur seekho

Chalo sample `12 37` par code ka dry run karte hain.

[[visual:bench-swap-dry-run]]

| Kadam | bench1 | bench2 | temp | chhapa |
|---|---|---|---|---|
| read | 12 | 37 | – | – |
| `temp = bench1` | 12 | 37 | 12 | – |
| `bench1 = bench2` | 37 | 37 | 12 | – |
| `bench2 = temp` | 37 | 12 | 12 | – |
| print | 37 | 12 | 12 | `37 12` |

Teesri row dekho. Ek pal ke liye dono bench par 37 hai. 2-kadam swap theek yahin ruk jaata hai, aur isi liye wo ek hi number do baar chhaapta hai. Humare version me `temp` ke paas ab bhi 12 hai, isliye aakhri line use wapas rakh sakti hai.

**Time complexity (samay) kya hai?** O(1). Program 3 assignment aur 1 print karta hai, numbers kuch bhi hon.

**Space complexity kya hai?** O(1). Hum ek extra dabba, `temp`, use karte hain.

**Dilchasp observations.**

- Aakhir me bhi `temp` me 12 hai. Ye theek hai. Wo sirf helper tha, aur hum use kabhi nahi chhapte.
- Do baar swap karne se purana kram wapas aa jaata hai. Isi liye "ulta chhapo" wali galti bilkul bina swap jaisi dikhti hai.
- Yahi 3-kadam pattern har type ke liye chalta hai: do naam, do char, do daam.

**Aam galtiyan.**

- 2-kadam swap, jo ek number do baar chhaapta hai.
- `temp` me galat variable bachana, ya use badalne ke baad bachana.
- Swap karke phir ulte kram me bhi chhapna.
- C++ ya Java me `int bench1 = bench2;` likhna, jo usi naam ka naya dabba banane ki koshish karta hai.

**Related sawaal.** Agla `update-the-score` try karo (ek dabba, badalne se pehle aur baad me chhapa), phir `rotate-three-seats` (teen dabbe, ek temp).

**Interview follow-up.** Kya teesre variable ke bina do poore numbers swap kar sakte ho? Arithmetic ki kuch chaalein hain, par wo overflow kar sakti hain aur padhne me mushkil hain. Asli code me temp wala version saaf aur safe jawab hai, aur aap ye keh sakte ho.

> **Note:** Is chapter ke har assignment wale sawaal ke liye kaagaz par trace table bharo: har line ki ek row, har variable ka ek column. Ye judge se pehle khoi hui values pakad leta hai.

**Swap teen chaalein hai: bachao, badlo, wapas rakho. Jo value abhi chahiye, use kabhi overwrite mat karo.**
