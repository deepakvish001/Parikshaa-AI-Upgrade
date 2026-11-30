## Samasya

**Ek ration shop har card ka record rakhti hai. Line 1 me parivaar ka size f aur card number c (10^12 tak) hai. Line 2 parivaar ke mukhiya ka poora naam hai, spaces ke saath. Line 3 village hai, ek shabd. Inhe khud padho aur 3 line chhapo: `Card <c>`, `Head: <name>, <village>` aur `Members: <f>`.**

```text
Input:  5 300412789561
        Ramesh Chandra Yadav
        Belaganj
Output: Card 300412789561
        Head: Ramesh Chandra Yadav, Belaganj
        Members: 5
```

Ye stretch sawaal ek hi input me padhne ke teen hunar rakhta hai: ek value jise bada type chahiye, numbers ke theek baad ek line, aur ek output kram jo input ka kram nahi hai.

## Samasya samjho

Starter khaali hai. **Input** section ko table me badlo, har value ki ek row, input ke kram me.

| Value | Type (constraints se) | C++ | Java |
|---|---|---|---|
| f | chhota poora number, 1 se 20 | `cin >> f;` | `in.nextInt()` |
| c | poora number 10^12 tak | `long long c; cin >> c;` | `in.nextLong()` |
| name | spaces wali line, 40 characters tak | `getline(cin >> ws, name);` | `in.nextLine()` |
| village | ek shabd, 20 letters tak | `cin >> village;` | `in.next()` |

Teen check:

1. **Wahi kram.** f, phir c, phir naam, phir village. Output ko c pehle aur f aakhir me chahiye, par ye prints ka kaam hai, reads ka nahi.
2. **Sahi type.** c 10^12 ho sakta hai. Sabse bada `int` 2147483647 hai, lagbhag 2·10^9. Isliye c ko `long long` / `long` chahiye. f zyada se zyada 20 hai, isliye `int` theek hai.
3. **Shabd ya line?** Naam me spaces hain, isliye ye line hai. Village ek shabd hai, isliye shabd read sahi hai.

**Output.** 3 line, record ke kram me: card, head, members.

> **Note:** Do kramon ko dimaag me alag rakho. **Reads** input ke peeche chalte hain. **Prints** output ke peeche chalte hain. Zyadatar ulte-pulte jawab tab aate hain jab ek kram doosre me ghus jaata hai.

## Hal tak pahuncho

Chalo inputs haath se chalate hain. Har ek ko ek tarah ki galti pakadne ke liye chuna gaya hai.

**Udaharan 1:** `5 300412789561` / `Ramesh Chandra Yadav` / `Belaganj` → `Card 300412789561`, `Head: Ramesh Chandra Yadav, Belaganj`, `Members: 5`

Kyun ye example? Ye pehla sample hai, aur teeno hunar isme dikhte hain. Card number 2147483647 se bahut upar hai. Naam me 3 shabd hain aur ye numbers ke theek baad aata hai. Aur 5 pehle padha jaata hai par aakhir me chhapta hai.

**Udaharan 2:** `2 48213` / `Sushila Devi` / `Khairi` → `Card 48213`, `Head: Sushila Devi, Khairi`, `Members: 2`

Kyun ye example? Ye doosra sample hai. Card number chhota hai, isliye `int` wala program yahan type wala hissa pass kar leta hai. Par saada `getline` phir bhi fail hota hai: `cin >> f >> c` ke baad ungli line 1 ke newline se theek pehle khadi hai. Saada `getline` us line ka khaali bacha hissa padhta hai, aur phir `cin >> village` `Sushila` le leta hai.

**Udaharan 3:** `20 1` / `Abdul Rashid Ansari` / `Chakia` → `Card 1`, `Head: Abdul Rashid Ansari, Chakia`, `Members: 20`

Kyun ye example? f bada hai aur c bahut chhota. Agar program line 1 ko `f, c` ki jagah `c, f` padhe, to ye `Card 20` aur `Members: 1` chhaapta hai. Yahan adla-badli aasaani se dikhti hai.

**Udaharan 4:** `7 7` / `Sita Ram` / `Rampur` → `Card 7`, `Head: Sita Ram, Rampur`, `Members: 7`

Kyun ye example? f aur c barabar hain. Ulta read ye test kismat se pass kar leta hai. Ye yaad dilata hai ki ek pass hua test kram ko sahi saabit nahi karta; sirf wo tests dikha sakte hain jahan values alag hon.

**Observations.**

- `cin >> f >> c` ke baad line 1 ka newline abhi bhi intezaar kar raha hai. Naam wale read ko use chhodna hoga.
- Naam line ki tarah padhne ke baad ungli line 3 ki shuruaat par hai. Shabd read bina extra kadam ke village le leta hai.
- Kram badalne me kuch kharch nahi: jab saari values dabbon me hain, hum unhe kisi bhi kram me chhaap sakte hain.

### Brute force

Sabse seedha tareeka number banata hi nahi. Ye input ko haath se lines me kaatta hai, line 1 ko uske space par todta hai, aur har value ko text rakhta hai.

```text
lines ← the input cut at every newline
f_text ← the part of lines[1] before the space
c_text ← the part of lines[1] after the space
PRINT "Card ", c_text
PRINT "Head: ", lines[2], ", ", lines[3]
PRINT "Members: ", f_text
```

Ye sahi hai, aur kyunki kuch bhi number nahi, kuch overflow nahi ho sakta. Par ye sirf isliye chalta hai kyunki hum hisaab nahi karte. Jis din shop ko "members × 5 kg chawal" chahiye, values asli numbers honi chahiye, aur tab type ka sawaal wapas aata hai. Isliye hum sahi reads seekhte hain.

### Optimal

Har value ko uske apne read aur type se padho, phir record ke kram me chhapo:

```text
f ← READ NUMBER (int)                (line 1)
c ← READ NUMBER (long long / long)   (line 1)
name ← SKIP the newline, READ LINE   (line 2)
village ← READ WORD                  (line 3)
PRINT "Card ", c
PRINT "Head: ", name, ", ", village
PRINT "Members: ", f
```

**Ek galat raasta.** Learner `int f, c;` likhta hai kyunki "dono ek hi line par hain, to ek hi tarah ke hain". `300412789561` ke liye C++ me read fail hota hai. Stream phir padhna band kar deti hai, isliye naam aur village bhi galat ho jaate hain. Java me `long c = in.nextInt();` safe lagta hai kyunki dabba `long` hai, par read khud `nextInt` hai, aur `Integer.parseInt` throw karta hai. **Seekh: read ka type value ke size se match hona chahiye, sirf dabbe ke type se nahi.**

**Ek aur galat raasta.** Learner type theek kar leta hai par saada `getline(cin, name)` likhta hai. Naam khaali aata hai, aur `cin >> village` naam ka pehla shabd le leta hai. Program `Head: , Ramesh` chhaapta hai, jo typing ki galti jaisa dikhta hai, padhne ki nahi. **Seekh: `cin >>` ke baad har `getline` ko `cin >> ws` chahiye.**

> **Note:** C me line 1 ko `fgets` se padho aur dono numbers `sscanf(buf, "%d %lld", &f, &c)` se nikaalo. Phir `fgets` naam padhta hai, beech me koi bacha newline nahi. c ko `%lld` se chhapo, kabhi `%d` se nahi.

## Code likho

Submit se pehle ye check karo:

- Kya c C++ aur C me `long long` hai, aur Java me `in.nextLong()` se padha gaya?
- Kya f aur c kram `f`, phir `c` me padhe gaye?
- C++ me, kya naam `getline(cin >> ws, name)` se padha gaya?
- C me, kya maine naam par `fgets` ka rakha hua newline hataya?
- Kya 3 lines card, head, members ke kram me chhapi, naam aur village ke beech `, ` ke saath?

[[code-tabs]]

> **Note:** JavaScript me `Number` poore numbers ko lagbhag 9·10^15 tak bilkul sahi rakhta hai, isliye 10^12 tak ka card number `BigInt` ke bina safe hai. Python me `int` ki koi seema hi nahi.

## Jaancho aur seekho

Chalo pehle sample par code ka dry run karte hain.

[[visual:ration-card-dry-run]]

| Kadam | f | c | name | village | chhapa |
|---|---|---|---|---|---|
| read f, c | 5 | 300412789561 | – | – | – |
| skip, read name | 5 | 300412789561 | `Ramesh Chandra Yadav` | – | – |
| read village | 5 | 300412789561 | `Ramesh Chandra Yadav` | `Belaganj` | – |
| print 3 lines | 5 | 300412789561 | `Ramesh Chandra Yadav` | `Belaganj` | Card, Head, Members |

Ab row 1 ko `int c` ke saath dohraao. Read fail hota hai, dabba 300412789561 nahi rakhta, aur stream uske baad har read se mana kar deti hai. Row 2 aur 3 ko phir kuch nahi milta. Row 1 ka ek galat type poora record khaali kar deta hai.

**Time complexity (samay) kya hai?** O(L), jahan L naam ki lambai hai (zyada se zyada 40). Baaki har read aur print fixed kaam hai.

**Space complexity kya hai?** Naam aur village ke liye O(L).

**Dilchasp observations.**

- Teen alag galtiyan, teen alag tests: bada c, numbers ke baad koi bhi naam, aur c se alag f.
- C++ me fail hua read program nahi rokta. Ye chupchaap uske baad ka har read bigaad deta hai.
- Padhna aur chhapna do alag kadam hain, apne-apne kram ke saath.

**Aam galtiyan.**

- Card number ke liye `int`, ya `long` me `nextInt()`.
- `cin >> f >> c` ke baad saada `getline`.
- c pehle chhapta hai isliye `c, f` padhna.
- Naam aur village ke beech comma aur space bhool jaana.

**Related sawaal.** Line-phir-numbers kram ke liye `marks-from-four-lines` par wapas jao. Phir `form-fields-reorder` try karo, jahan input ke kram me padhna aur naye kram me chhapna hi poora kaam hai.

**Interview follow-up.** Maan lo asli ration card number me 12 digits hon par wo zero se shuru ho sake, jaise `000412789561`. Kya `long long` tab bhi chalega? Nahi: ise number ki tarah padhne se aage ke zero gir jaate hain. Tab card number ko shabd ki tarah, text ki tarah padhna hoga. Constraints tay karte hain ki value number hai ya label.

> **Note:** Har naye sawaal ke liye pehle table likho: value, type, read. Phir prints output ke kram me likho. Do list, do kram, koi gadbad nahi.

**Input ke kram me padho, har value ke liye sahi type aur sahi read ke saath; output ke kram me chhapo.**
