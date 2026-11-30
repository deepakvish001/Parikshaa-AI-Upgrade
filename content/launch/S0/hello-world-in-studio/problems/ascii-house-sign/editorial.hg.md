## Samasya

**Tanvi ki family Shanti Nagar colony ke ek naye ghar me aayi hai. Colony office me ek purana printer hai jo sirf keyboard ke characters chhaapta hai. Har nayi family ke liye wo ek chhota house sign chhaapta hai: `/` aur `\` se bani chhat, aur ek box jisme ghar ka number hai. Ghar ka number h diya hai, sign bilkul sahi chhapo.**

```text
Input:  204
Output:
   /\
  /  \
 /    \
/______\
| 204  |
|______|
```

Sirf line 5 ke 3 digits input se aate hain. Baaki 5 line hamesha same rehti hain.

## Samasya samjho

Ye ek stretch sawaal hai. Ye seedha printing jaisa dikhta hai, aur hai bhi. Par isme 2 naye idea chhupe hain: kuch characters string ke andar type karna mushkil hai, aur line ki shuruaat ke spaces bhi output ka hissa hain.

> **Note:** Judge line ke **aakhir** ke spaces ignore karta hai. Line ki **shuruaat** ke spaces ignore **nahi** karta. Line 1 bilkul 3 spaces se shuru honi chahiye, line 2 2 se, aur line 3 1 se.

**Input.** Ek poora number h. Starter ne ise pehle hi variable `h` me padh liya hai.

- h me kitne digits hain? Hamesha 3, kyunki 100 ≤ h ≤ 999.
- Kya ye 0 se shuru ho sakta hai, jaise `045`? **Nahi.**

**Output.** Bilkul 6 line. Har ek ko dekho:

1. 3 spaces, `/`, `\`.
2. 2 spaces, `/`, 2 spaces, `\`.
3. 1 space, `/`, 4 spaces, `\`.
4. `/`, 6 underscores, `\`.
5. `|`, 1 space, h ke 3 digits, 2 spaces, `|`.
6. `|`, 6 underscores, `|`.

Line 4, 5 aur 6 teeno 8 characters chaudi hain, isliye deewaarein seedhi khadi rehti hain.

**Process.** 5 fixed line chhapo, aur 1 line h se banao. Asli kaam backslash ko sahi type karna hai.

## Hal tak pahuncho

**Backslash mushkil kyun hai?** C, C++, Java aur JavaScript me string ke andar backslash `\` ek **escape sequence** shuru karta hai. Jaise `\n` ka matlab hai "nayi line". To computer `\` ke baad wale character ko khaas tareeke se padhta hai. Ek asli backslash chhapne ke liye aapko 2 likhne padte hain: `\\`. In strings ke liye Python bhi aise hi kaam karta hai.

Chalo kuch inputs haath se try karte hain.

**Udaharan 1:** `204` → line 5 hai `| 204  |`

Kyun ye example? Ye sample hai. Ye poori drawing dikhata hai, aur baaki har line waisi hi rehti hai.

**Udaharan 2:** `100` → line 5 hai `| 100  |`

Kyun ye example? Ye sabse chhota h hai. Isme bhi 3 digits hain, isliye box ab bhi 8 characters chauda hai.

**Udaharan 3:** `999` → line 5 hai `| 999  |`

Kyun ye example? Ye sabse bada h hai. Har h me 3 digits hain, isliye uske aas-paas ke spaces kabhi nahi badalte.

**Udaharan 4:** wahi drawing ek typo ke saath: C me `"   /\n"`.

Kyun ye example? Ye dikhata hai ki ek chhoota backslash kya karta hai. Program `   /` chhaapta hai aur phir nayi line par kood jaata hai. Chhat ka `\` gaayab ho jaata hai, aur judge Wrong Answer kehta hai.

**Observations.**

- Chhat me ek pattern hai: line number 1 badhta hai, aage ke spaces 1 ghatte hain, aur andar ka gap 2 badhta hai.
- Sirf line 5 h par nirbhar hai. Baaki 5 line fixed text hain.
- Na koi loop hai, na koi faisla. Ye ab bhi printing ka sawaal hai, bas mushkil characters ke saath.

### Brute force

Ek seedha tareeka hai 6 rows aur 8 columns ke grid par drawing banana. Use spaces se bharo. Phir har `/`, `\`, `_` aur `|` ko uske cell me rakho, aur h ke 3 digits row 5, columns 3 se 5 me. (Code 0 se ginta hai, isliye wo row 4, columns 2 se 4 hai.) Phir har row chhapo.

```text
grid ← 6 rows of 8 spaces
FOR r = 0 to 3: grid[r][3 - r] ← "/"; grid[r][4 + r] ← "\"
FOR c = 1 to 6: grid[3][c] ← "_"; grid[5][c] ← "_"
put "|" at both ends of rows 4 and 5
put the digits of h in row 4, columns 2, 3, 4
PRINT each row
```

Ye sahi hai, aur drawing programs aise hi sochte hain. Par ek chhoti fixed drawing ke liye ye bahut zyada kaam hai. Isse ek baat dikhti hai: **har line me har character ki ek exact jagah hai.**

### Optimal

6 line ko 6 print statements me likho. Har backslash ko double karo. Line 5 ke liye `| `, h aur `  |` jodo.

```text
PRINT "   /\\"
PRINT "  /  \\"
PRINT " /    \\"
PRINT "/______\\"
PRINT "| " + h + "  |"
PRINT "|______|"
```

**Ek galat raasta.** Bahut se beginners drawing copy karke `"   /\"` likhte hain, ek backslash ke saath. C, C++, Java aur JavaScript me `\"` ek escaped quote ban jaata hai, string kabhi khatam nahi hoti, aur code compile nahi hota. Python bhi syntax error de kar ruk jaata hai. **Seekh: screen par jo bhi `\` dekhna hai, wo code me `\\` hai.**

**Ek aur galat raasta.** Kuch log sochte hain shuru ke spaces se fark nahi padta aur line 1 par `/\` chhaap dete hain. Tab chhat baayen jhuk jaati hai, aur judge Wrong Answer kehta hai, kyunki shuru ke spaces letters ki tarah milaaye jaate hain.

**Teesra galat raasta.** Line 5 par `"| " + h + " |"` likhne se number ke baad sirf 1 space aata hai. Box 7 characters chauda ho jaata hai, aur daayin deewaar andar aa jaati hai.

> **Note:** C me chhat ki line ka ant `\\\n` hai: ek asli `\` ke liye 2 backslash, phir nayi line ke liye `\n`. Gino: line se 3 backslash. Sirf 2 hon to `\\n` banta hai, jo ek backslash aur letter `n` chhaapta hai, aur nayi line nahi.

## Code likho

Submit se pehle check karo:

- Kya line 1 3 spaces se, line 2 2 se, line 3 1 se, aur line 4 bina space ke shuru hoti hai?
- Kya code me har backslash `\\` likha hai?
- Kya line 4 aur line 6 par 6 underscores hain?
- Kya line 5 bilkul `|`, 1 space, h, 2 spaces, `|` hai?
- Kya maine bilkul 6 line chhapi, upar koi khaali line nahi?

[[code-tabs]]

> **Note:** Agar drawing thodi tedhi lage, to apna output aur expected output text editor me 2 line me, ek ke neeche ek, copy karo. Fark turant dikh jaayega.

## Jaancho aur seekho

Chalo sample `204` par code ka dry run karte hain.

[[visual:house-sign-dry-run]]

| Kadam | h | row | ab tak chhapa |
|---|---|---|---|
| read | 204 | – | – |
| roof | 204 | – | line 1 se 3 |
| base | 204 | – | line 1 se 4 |
| row | 204 | bani: deewaar, space, 204, 2 spaces, deewaar | line 1 se 4 |
| print row | 204 | wahi | line 1 se 5 |
| floor | 204 | wahi | saari 6 line |

**Time complexity (samay) kya hai?** O(1). Drawing me hamesha 6 line hain, har ek zyada se zyada 8 characters ki, h kuch bhi ho.

**Space complexity kya hai?** Ye bhi O(1): sirf ek chhoti line banti hai.

**Dilchasp observations.**

- Code ka backslash hamesha screen ka backslash nahi hota. Computer `\` aur agle character ko saath me padhta hai.
- Shuru ke spaces asli output hain. Aakhir ke spaces humara judge check nahi karta, par doosri jagah is par bharosa mat karo.
- h me hamesha 3 digits hain, isliye box ki chaudai kabhi nahi badalti. Agar h me 1 se 5 digits ho sakte, to digits gin kar spaces jodne padte. Wo baad ka chapter hai.

**Aam galtiyan.**

- 2 ki jagah ek backslash.
- C me `\\\n` ki jagah `\\n`, isliye line kabhi khatam nahi hoti.
- Chhat ki lines ke shuru ke spaces chhoot gaye.
- 6 ki jagah 5 ya 7 underscores.
- Line 5 par number ke baad sirf 1 space.

**Related sawaal.** Exact punctuation ki aur practice ke liye `price-tag-rupees` par wapas jao, aur `namaste-board` par bhi, jo is chapter ka pehla sawaal hai, ye dekhne ke liye ki aap kitna aage aa gaye.

**Interview follow-up.** Agar chhat oonchi ho, input me di gayi n line ki, to? Tab line i ko aage n − i spaces aur andar 2 × (i − 1) spaces chahiye. Aap ise loop se chhapoge, jo jaldi seekhoge. Abhi kaagaz par n = 4 ka pattern likh kar dekho.

> **Note:** Apni galti-diary me "escape sequences" likho: `\n` nayi line hai, `\\` ek backslash hai, `\"` ek quote mark hai. Jab bhi paths, patterns ya quotes chhapoge, ye phir milenge.

**Ek asli backslash ke liye code me 2 chahiye, aur line ki shuruaat ka har space ginta hai.**
