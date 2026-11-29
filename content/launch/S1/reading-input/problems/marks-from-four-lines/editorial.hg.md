## Samasya

**School ki marks sheet ko har student ke liye 4 line milti hain: poora naam (spaces ke saath), phir 3 marks, har line me ek. Inhe khud padho aur `<name>: total <m1 + m2 + m3>` chhapo.**

```text
Input:  Ritu Kumari
        78
        85
        91
Output: Ritu Kumari: total 254
```

Is chapter me pehli baar hum values padhte **aur** unse hisaab karte hain. Isliye har read se asli number milna chahiye, sirf sahi characters nahi.

## Samasya samjho

Starter khaali hai. Hum table se shuru karte hain, har value ki ek row, input ke kram me.

| Value | Type (constraints se) | C++ | Java |
|---|---|---|---|
| name | spaces wali line, 40 characters tak | `getline(cin, name);` | `in.nextLine()` |
| m1 | poora number, 0 se 100 | `cin >> m1;` | `in.nextInt()` |
| m2 | poora number, 0 se 100 | `cin >> m2;` | `in.nextInt()` |
| m3 | poora number, 0 se 100 | `cin >> m3;` | `in.nextInt()` |

Teen check:

1. **Wahi kram.** Pehle naam, phir 3 marks.
2. **Sahi type.** Total zyada se zyada 3 × 100 = 300 hai, isliye `int` kaafi se bhi zyada hai.
3. **Shabd ya line?** Naam `Mohd. Arif Khan` ho sakta hai. Isme spaces hain, isliye ye **line** hai. Marks numbers hain.

**Output.** Naam, phir `: total `, phir jod. Marks 40, 0 aur 100 ke liye jod 140 hai.

> **Note:** "Har mark apni line par hai" batata hai ki lines kahan tootti hain. Iska matlab ye **nahi** ki har mark ke liye line read chahiye. Number read number ke aage ka newline chhod deta hai, isliye `cin >> m1 >> m2 >> m3` 3 line par 3 numbers padh leta hai.

## Hal tak pahuncho

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `Ritu Kumari` / `78` / `85` / `91` → `Ritu Kumari: total 254`

Kyun ye example? Ye pehla sample hai. Naam pehle hai, isliye saada line read poori line 1 leta hai aur uske newline ke aage nikal jaata hai. Ungli ab `78` ke `7` par hai, aur 3 number reads bina jaal ke aate hain. 78 + 85 + 91 = 254.

**Udaharan 2:** `Mohd. Arif Khan` / `40` / `0` / `100` → `Mohd. Arif Khan: total 140`

Kyun ye example? Isme 0 aur 100 hain, mark ke dono sire. Ye text wala jaal bhi dikhata hai. Lines ko text ki tarah jodoge to `400100` milega. Sirf asli numbers 140 dete hain.

**Udaharan 3:** `Kr. Amit Gupta` / `9` / `9` / `9` → `Kr. Amit Gupta: total 27`

Kyun ye example? 1 digit ke marks me text jodne se `999` milta hai, jo phir bhi number jaisa dikhta hai. Galat program bharosemand lagne wala jawab chhaap sakta hai. Sirf jod, 27, sahi hai.

**Udaharan 4:** `Sneha` / `55` / `66` / `77` → `Sneha: total 198`

Kyun ye example? 1 shabd ka naam. Shabd read (`cin >> name`) yahan pass ho jaata hai, isliye tests me spaces wale naam bhi hone chahiye. Har galat program alag tarah ke input se pakda jaata hai.

**Observations.**

- Ye surakshit kram hai: pehle line, baad me numbers. Line se pehle koi newline peeche nahi chhootta.
- Python ka `readline()` aur JavaScript ki lines **text** deti hain. `"78"` aur `78` chhapne par ek jaise dikhte hain, par `+` ke saath alag bartaav karte hain.
- C++, Java aur C me number read seedha number deta hai, isliye wahan text wala jaal ho hi nahi sakta.

### Brute force

Sabse seedha tareeka total ko ek-ek point karke ginta hai, jaise aap kaagaz par tick lagaate ho.

```text
name ← READ LINE
total ← 0
FOR each of the 3 marks m:
    REPEAT m times: total ← total + 1
PRINT name, ": total ", total
```

Ye sahi jawab deta hai, aur zyada se zyada 300 kadam tez hain. Par jo baat ek `+` kehta hai uske liye ye lamba raasta hai. Ise bhi har mark number ke roop me chahiye, ye jaanne ke liye ki kitni baar dohrana hai. Isliye ye humein marks theek se padhne se nahi bachata.

### Optimal

Ek line read, teen number reads, ek jod:

```text
name ← READ LINE                (line 1)
m1, m2, m3 ← READ NUMBER × 3    (lines 2 to 4)
total ← m1 + m2 + m3
PRINT name, ": total ", total
```

**Ek galat raasta.** JavaScript me learner input ko lines me split karke `lines[1] + lines[2] + lines[3]` likhta hai. Har line text hai, aur text par `+` use jod deta hai. Pehle sample ke liye ye `Ritu Kumari: total 788591` chhaapta hai. **Seekh: line read text deta hai. Hisaab se pehle use JavaScript me `Number(...)` ya Python me `int(...)` se number banao.**

**Ek aur galat raasta.** Python me learner `m1, m2, m3 = map(int, input().split())` likhta hai, jaise 3 marks ek hi line par hon. Par line 2 me sirf 1 mark hai. Python 1 value ko 3 naamon me nahi khol sakta, isliye error throw hota hai aur program ruk jaata hai. Statement kehta hai har line me ek mark; read ko usse match karna chahiye.

> **Note:** C++ me `cin >> name` sirf `Ritu` padhta. Agla read, `cin >> m1`, phir `Kumari` se milta. Ye fail hota, aur m1, m2 aur m3 teeno 0 reh jaate. Output `Ritu: total 0` shaant dikhta hai par galat hai. Java me `in.next()` yahi galti karta hai aur program crash ho jaata hai.

## Code likho

Submit se pehle ye check karo:

- Kya naam **line** ki tarah, aur sabse pehle padha gaya?
- C me, kya maine `fgets` ka rakha hua newline hataya?
- Python aur JavaScript me, kya maine jodne se pehle har mark ko number banaya?
- Kya maine marks har line se ek padhe, sab line 2 se nahi?
- Kya output bilkul `name: total sum` hai, colon ke baad space aur chhote `t` ke saath?

[[code-tabs]]

> **Note:** C me `fgets` ke naam padhne ke baad `scanf("%d %d %d", ...)` 3 marks padhta hai. Format ke spaces newlines bhi chhod dete hain, isliye 3 line utni hi aasaani se padhi jaati hain jitni 1.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:marks-sheet-dry-run]]

| Kadam | name | m1 | m2 | m3 | total |
|---|---|---|---|---|---|
| read name | `Ritu Kumari` | – | – | – | – |
| read marks | `Ritu Kumari` | 78 | 85 | 91 | – |
| add | `Ritu Kumari` | 78 | 85 | 91 | 254 |
| print | `Ritu Kumari` | 78 | 85 | 91 | 254 |

Ab ise galat JavaScript program ki tarah dohraao. Row 2 me marks text `"78"`, `"85"` aur `"91"` hain. Row 3 me `+` inhe `"788591"` me jod deta hai. Table lagbhag wahi dikhti hai; sirf dabbon ka type alag hai, aur fail hone ke liye itna kaafi hai.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 40). 3 marks aur ek jod ka kaam fixed hai.

**Space complexity kya hai?** Naam ke liye O(L).

**Dilchasp observations.**

- Kram line, phir numbers me newline wala jaal nahi. Yahan jaal padhi gayi cheez ka type hai, ungli ki jagah nahi.
- 1 digit ke marks text wale jaal ko asli number jaisa dikhaate hain. Hamesha aise sample se check karo jiska jod aapko pata ho.
- Total 0 ho to bhi `0` chhapna hai.

**Aam galtiyan.**

- Naam ko shabd ki tarah padhna.
- Python ya JavaScript me text jodna.
- Saare marks ek line se padhna.
- `Total` capital T ke saath chhapna, ya colon ke baad space na dena.

**Related sawaal.** `number-line-number` par wapas nazar daalo, jahan line se pehle number aata hai aur jaal dikhta hai. Phir `ration-card-record` try karo, jo bada number, numbers ke baad line aur naya print kram milata hai.

**Interview follow-up.** Agar 3 marks ek hi line par hote, jaise `78 85 91`? Tab bhi wahi `cin >> m1 >> m2 >> m3` C++ aur Java me chalta hai, kyunki number reads spaces aur newlines dono chhodte hain. Sirf Python aur JavaScript ke line-by-line code ko `split()` chahiye hota.

> **Note:** Kuch bhi jodne se pehle poocho: "Ye dabba number hai ya text?" Chhapna farak chhupa deta hai. `+` ka nishaan nahi.

**Naam ko line ki tarah padho, marks ko asli numbers ki tarah padho, aur tabhi unhe jodo.**
