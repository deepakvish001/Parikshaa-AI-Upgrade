## Samasya

**Ek log me `m` command lines hain aur unke beech blank lines. `add` naam ki list me numbers likhta hai, `note` naam ko ek text deta hai jisme spaces ho sakte hain, aur `sum`, `max` aur `show` naam ke baare me poochhte hain. Har sawaal ka jawab order me do.**

```
Input:
9
note ravi Flat B-12, ring bell twice
add ravi 3 120 80 -50

add priya 2 200 150
sum ravi
max ravi
show ravi
   
add ravi 1 300
max ravi
show priya

Output:
150
120
Flat B-12, ring bell twice
300
NO NOTE
```

Ravi ko ek note aur numbers 120, 80 aur -50 milte hain. Uska total 150 hai aur sabse bada number 120. Uska note apni line ka poora baaki hissa hai, spaces aur comma ke saath. 2nd command ke baad wali khaali line aur 6th ke baad wali 3 spaces wali line blank hain: wo skip hoti hain, aur 9 commands me nahi hain. Ravi ko 300 aur milne ke baad uska sabse bada number 300 hai. Priya ke paas numbers hain par note nahi.

Jo state hame rakhni hai wo chhoti aur aasaan hai. Is problem ka mushkil hissa padhna hai. Ab tak jo input humne dekha wo zyadatar tokens ki stream tha: numbers aur words jo kisi bhi whitespace se alag hain, jahan newline ka koi matlab nahi. Yahan newline ka matlab sab kuch hai. Wo command khatam karta hai, wo note khatam karta hai, aur jis line par kuch nahi wo command hi nahi. To hame aisa reader chahiye jo poori lines ke saath kaam kare, aur jab chahe ek line ke andar tokens bhi padh sake.

## Samasya samjho

Seedhe code par mat koodo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Log order me padha jaata hai.** Ek `sum` sirf usse pehle likhe numbers ginta hai.
- **Har naam ke paas 2 alag cheezein hain:** numbers ki ek list aur ek note. `add` sirf list ko chhoota hai, `note` sirf note ko.
- **Note ka text uski line ka baaki hissa hai.** Wo naam ke baad wale space ke theek baad shuru hota hai, aur line ke end par khatam hota hai. Uske andar ke spaces, ek ke baad ek 2 ya 3 bhi, uska hissa hain.
- **Blank line command nahi hai.** Wo khaali hai, ya usme sirf spaces hain. Wo line 1 ke baad kahin bhi ho sakti hai, aakhri command ke baad bhi, aur `m` use nahi ginta.
- **Sirf sawaal print karte hain.** `add` aur `note` kuch print nahi karte.

5 commands, likh kar:

| Command | Matlab | Print karta hai |
|---|---|---|
| `add NAME k a1 ... ak` | `NAME` ki list me `k` numbers jodo | kuch nahi |
| `note NAME TEXT` | `NAME` ka note `TEXT` set karo | kuch nahi |
| `sum NAME` | list ka total | ek number, khaali list ke liye 0 |
| `max NAME` | list ka sabse bada number | ek number, ya `EMPTY` |
| `show NAME` | latest note | text, ya `NO NOTE` |

Solution ka shape, use jaanne se pehle:

```
read line 1 -> m; then read lines: skip blank ones, cut each command by its spaces, update the name's state or answer from it -> print all answers at once
```

> **Note:** Token problem me 1 line par "1 2" aur 2 lines par "1" aur "2" ek hi input hain. Is problem me nahi. Reader likhne se pehle tay karo ki tumhare input me newline ka matlab kya hai. Yahan wo command khatam karta hai.

### Input ke baare me sawaal

- Kitne commands? **1 se 10^5 tak.** Har command lagbhag O(1) ya O(uski line ki lambai) me handle hona chahiye.
- Input kitna lamba hai? **Zyada se zyada 10^6 characters.** Poora padhna sasta hai agar hum bade blocks me padhein, 1 character ek baar me nahi.
- Kitne numbers? **Sab `add` lines milkar zyada se zyada 2 · 10^5.** Ek akeli `add` line sab rakh sakti hai.
- Ek number kitna bada? **-10^9 se 10^9 tak.** Har ek `int` me fit hota hai.
- Total kitna bada ho sakta hai? 10^9 ke 2 · 10^5 numbers **2 · 10^14** banate hain. Wo `int` me fit nahi hota. Totals C++ me `long long` aur Java me `long` hone chahiye.
- Note me kya ho sakta hai? **1 se 100 characters:** letters, digits, spaces aur kuch marks. Wo kuch bhi dikh sakta hai, command jaisa bhi: `note a add b 2 5 6` `a` ka note hai, aur `b` me kuch nahi jodta.

### Output ke baare me sawaal

- Kitni lines? **Har `sum`, `max` aur `show` ki 1 line.** Unme se kam se kam 1 hota hai.
- Agar naam ke paas numbers nahi? `sum` 0 print karta hai, aur `max` `EMPTY`. Ye us naam ke liye bhi hai jo kabhi use nahi hua, aur us naam ke liye jiski akeli `add` line me `k = 0` tha.
- Agar naam ka note nahi? `show` `NO NOTE` print karta hai.
- Kya output unique hai? **Haan.** Note bilkul waisa bahar aana chahiye jaisa andar gaya, har space ke saath.

Ab hum task jaante hain. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chalo chhote cases haath se dekhte hain aur dekhte hain kya hota hai.

**Example 1:** upar wala sample, jawab 150, 120, `Flat B-12, ring bell twice`, 300 aur `NO NOTE`.

**Kyun ye example?** Isme har tarah ki command hai, 5 words wala note, aur 2 tarah ki blank lines: ek khaali aur ek 3 spaces wali. Jo reader pehli line ke baad theek 9 lines padhta hai wo dono blank lines ko command maan lega aur `max ravi` aur `show priya` tak kabhi nahi pahunchega. Isme ek negative number -50 bhi hai jo sabse bada number nahi badalta.

**Example 2:**

```
8
note meena sum  of 3 tiffins:  pay by UPI
show meena
add kiran 0

max kiran
sum kiran
add dev 2 -40 -15
max dev
show arjun
```

Jawab hain `sum  of 3 tiffins:  pay by UPI`, `EMPTY`, 0, -15 aur `NO NOTE`.

**Kyun ye example?** Meena ke note me 2 jagah ek ke baad ek 2 spaces hain, aur wo waise hi bahar aane chahiye. Wo `sum` word se shuru bhi hota hai, to jo reader bhool jaaye ki note kahan khatam hota hai wo use command samajh sakta hai. Kiran ki ek `add` line me `k = 0` hai: list exist karti hai, par khaali hai, to sabse bada number exist nahi karta. Dev ke paas sirf negative numbers hain, to uska sabse bada number -15 hai. Jo program apna maximum 0 se shuru karta hai wo 0 print karega.

**Example 3:**

```
3
add amma 3 1000000000 1000000000 1000000000
sum amma
max amma
```

Jawab hain 3000000000 aur 1000000000.

**Kyun ye example?** Har number `int` me fit hota hai, jo 2147483647 par khatam hota hai. Total 3000000000 nahi. Ek `int` total wrap hokar -1294967296 ban jaata hai.

**Example 4:**

```
3
note a add b 2 5 6
sum b
show a
```

Jawab hain 0 aur `add b 2 5 6`.

**Kyun ye example?** Note ka text bilkul command jaisa dikhta hai. Sirf line ka structure batata hai ki `add b 2 5 6` text hai. Jo token reader note ka 1 word padhta hai wo `b`, `2`, `5`, `6` ko agle commands ki tarah padhega, aur uske baad kuch achha nahi hota.

Hum kya notice karte hain?

- **Line kaam ki unit hai.** Har command 1 line hai, aur line ka end hi akela batata hai ki note kahan rukta hai.
- **Line ke andar hum phir bhi tokens use kar sakte hain.** Line `add ravi 3 120 80 -50` milne ke baad use spaces par todna safe hai, kyunki `add` line me koi free text nahi.
- **Sawaal ko naam ke baare me sirf 3 baatein chahiye:** uske kitne numbers hain, unka total aur sabse bada. Numbers khud hame phir kabhi nahi chahiye.

Par pehle ek slow solution banate hain jis par hum poora bharosa kar sakein.

### Brute force

Lines sahi tarike se padho, aur sab kuch rakho:

```
book = map from name to the list of all its numbers
notes = map from name to its text
for each line after line 1, until m commands are done:
    if the line is blank: skip it
    cut the command word and the name
    add:  append the k numbers to book[name]
    note: notes[name] = the rest of the line after the name
    sum:  walk book[name] and add up every number
    max:  walk book[name] and keep the largest, or EMPTY if it is empty
    show: print notes[name], or NO NOTE
```

Ye sahi kyun hai? List `book[name]` us naam ke ab tak likhe numbers theek order me rakhti hai, to use chalne se sahi total aur sahi sabse bada number milta hai. Notes apni line ke baaki hisse ki tarah rakhe jaate hain, to wo bilkul waise bahar aate hain jaise andar gaye.

Ye kitna fast hai? Ek `sum` ya `max` list ki lambai jitna kharch karta hai. 1 list me 1.5 · 10^5 numbers daalo aur phir uske baare me 10^5 sawaal poochho: ye lagbhag 1.5 · 10^10 additions aur comparisons hain. Iska hamara C++ version aise test par lagbhag 8 seconds chala, jabki limit 1 second hai. Hum ise Python me likh kar chhote tests ke checker ki tarah rakhte hain.

### Optimal

Jawab ke 2 hisse hain jo ek doosre par depend nahi karte: reader aur state.

**Hissa 1, reader.** Hum line 1 padhte hain aur use `m` banaate hain. Phir ek baar me 1 line padhte hain, ab tak dekhe commands ke counter `done` ke saath, aur `done = m` hone par ruk jaate hain. Har line ke liye:

1. Agar line khaali hai ya sirf spaces rakhti hai, use skip karo. Use mat gino.
2. Warna `done` 1 badhta hai. 1st space dhoondho. Command word usse pehle ka sab kuch hai.
3. `sum`, `max` aur `show` ke liye naam 1st space ke baad ka sab kuch hai.
4. `note` ke liye 2nd space dhoondho. Naam 1st aur 2nd space ke beech hai. **Text 2nd space ke baad ka sab kuch hai**, bina chhede.
5. `add` ke liye line ka baaki hissa `NAME k a1 ... ak` hai. Yahan koi free text nahi, to hum ise tokens ki tarah padh sakte hain: naam, phir `k`, phir `k` numbers.

Step 4 ki wajah se hi statement kehta hai ki command ke hisson ke beech "theek 1 space" hai. Is rule ki wajah se note line ka 2nd space hamesha naam ke theek baad wala hota hai. Text space se shuru nahi ho sakta, to kuch nahi khota.

**Hissa 2, state.** Har naam ke liye hum 3 numbers rakhte hain, aur ek note:

- `count`, naam ke kitne numbers hain;
- `total`, unka sum, 64-bit number ki tarah;
- `best`, unme sabse bada, jiska matlab sirf tab hai jab `count > 0`.

Ek `add` har naye number `a` ke liye inhe update karta hai: agar `count = 0` ya `a > best`, to `best = a`; phir `count` 1 badhta hai aur `total` `a` se badhta hai. Ek `sum` `total` print karta hai (anjaan naam ke liye 0). Ek `max` `count = 0` par `EMPTY` print karta hai, warna `best`. Ek `show` rakha hua text print karta hai, ya `NO NOTE`.

Chalo Example 1 chalate hain:

- Line 1 9 hai, to `m = 9`.
- `note ravi Flat B-12, ring bell twice`: command 1. 1st space `note` ke baad hai, 2nd `ravi` ke baad. Text `Flat B-12, ring bell twice` hai.
- `add ravi 3 120 80 -50`: command 2. Ravi ko count 3, total 150, best 120 milta hai.
- Ek khaali line: skip, `done` 2 par rehta hai.
- `add priya 2 200 150`: command 3. Priya ko count 2, total 350, best 200 milta hai.
- `sum ravi`: command 4, 150 print karta hai.
- `max ravi`: command 5, 120 print karta hai.
- `show ravi`: command 6, note print karta hai.
- 3 spaces ki line: skip, `done` 6 par rehta hai.
- `add ravi 1 300`: command 7. Ravi ke paas ab count 4, total 450, best 300 hai.
- `max ravi`: command 8, 300 print karta hai.
- `show priya`: command 9, `NO NOTE` print karta hai. Ab `done = 9`, aur hum ruk jaate hain.

5 printed lines expected output se match karti hain.

Ab Example 2. Note line `note meena sum  of 3 tiffins:  pay by UPI` hai. 1st space `note` ke baad hai aur 2nd `meena` ke baad. 2nd space ke baad ka sab kuch text hai, andar ke dono double spaces ke saath. `add kiran 0` Kiran ka count 0 aur total 0 banata hai, to `max kiran` `EMPTY` print karta hai aur `sum kiran` 0. Dev ko pehle -40 milta hai: count 0 hai, to `best = -40`. Phir -15: -15 > -40, to `best = -15`. `show arjun` ko koi note nahi milta.

**Ye sahi kyun hai?** 2 promises hain. Reader ka promise: program jo bhi command handle karta hai wo input ki theek 1 non-blank line hai, order me, aur note ka text theek uski line ka baaki hissa hai. Ye isliye sach hai kyunki hum sirf 1st aur 2nd space par kaatte hain aur text ko kabhi nahi chhoote, aur kyunki blank line kabhi `done` nahi badhati. State ka promise: har command ke baad, har naam ke liye, `count`, `total` aur `best` ab tak uske liye likhe numbers ka count, sum aur maximum hain. Ye shuru me sach hai, jab har count 0 hai, aur har naya number ise sach rakhta hai: count 1 badhta hai, sum `a` se badhta hai, aur naya maximum purane aur `a` me jo bada hai wo hai. Note bas aakhri rakha hua text hai. To har jawab sahi jawab hai.

**Ye kitna fast hai?** Har line ek baar padhi jaati hai aur ek baar kaati jaati hai, to padhne ka kharch O(input size) hai, zyada se zyada 10^6 characters. Har number `add` me O(1) leta hai, aur har sawaal 1 hash map lookup. 10^5 commands ke saath ye C++ me kuch milliseconds hai aur Python me ek second se kaafi kam.

### Har language me reader

**C++: lines ke liye `getline`.** `getline(cin, line)` agle newline tak padhta hai aur newline hata deta hai. Fast I/O phir bhi kaam karta hai: `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` `getline` ko bhi fast banate hain. Hum line 1 bhi `getline` se padhte hain aur `stoi` se number banaate hain. Blank line wo hai jahan `line.find_first_not_of(' ')` `string::npos` lautata hai. `add` line ke liye reference numbers ko `strtoll` se chalta hai, jo ek number padhta hai aur pointer ko uske aage le jaata hai. Ek `istringstream` bhi kaam karega, thoda slow. Jawab 1 `string` me `'\n'` ke saath jaate hain, kabhi `endl` nahi, aur ek baar print hote hain.

**C++: mixing ka trap.** Agar tum `m` ko `cin >> m` se padho aur phir `getline` bulao, to pehla `getline` line 1 ka khaali baaki hissa lautata hai, kyunki `cin >> m` newline se theek pehle ruka tha. Zyadatar problems me ye bug tumhari ek poori line kha jaata hai. Is problem me ye chhupa hua hai: khaali line blank dikhti hai, to hum use skip kar dete hain. Is kismat par bharosa mat karo. Line 1 `getline` se padho, ya `cin >> m` ke baad `cin.ignore()` bulao.

**Java: `BufferedReader.readLine()`.** Ye line bina newline ke lautata hai, ya input ke end par `null`. `line.trim().isEmpty()` blank line test karta hai. `indexOf(' ')` aur `indexOf(' ', from)` spaces dhoondhte hain, aur `substring` hisse kaatta hai. `add` line ke liye hum us 1 line ke baaki hisse par `StringTokenizer` banaate hain. Yahan kabhi `Scanner` use mat karo: wo slow hai, aur `nextInt()` ko `nextLine()` ke saath milane me C++ jaisa hi leftover-newline trap hai.

**Java: `PrintWriter` aur `flush()`.** Hum `BufferedWriter` ke around lipte `PrintWriter` se print karte hain. Wo text memory me rakhta hai aur bade blocks me likhta hai, jo fast hai. Par agar program `pw.flush()` ke bina khatam ho, to aakhri block kabhi memory se nahi nikalta, aur judge khaali ya kata hua output dekhta hai. Reference loop ke baad ek baar `flush()` bulata hai.

**Python: poore input ko `"\n"` par split karo.** `sys.stdin.buffer.read().decode().split("\n")` har line deta hai. `line.strip(" ") == ""` blank line test karta hai. Asli call `line.split(" ", 1)` hai: ye sirf 1st space par kaatta hai, to baaki hissa poora rehta hai. `rest.split(" ", 1)` phir naam ko note text se kaatta hai. Bina arguments ka seedha `split()` whitespace ke har run par kaatega aur note ke spaces kho dega.

**JavaScript: wahi plan.** `readFileSync(0, "utf8").split("\n")` lines deta hai, `indexOf` aur `slice` unhe kaatte hain. Total 2^53 se neeche rehta hai, to yahan `Number` exact hai.

**C: 1 buffer.** C reference poora input `fread` se padhta hai, phir use ek index se chalta hai, `'\n'` aur `' '` dhoondhte hue. Note buffer me ek pointer aur ek length ki tarah rakha jaata hai, to uska text kabhi copy ya change nahi hota. C me map nahi hai, to zyada se zyada 10 letters ka naam base 27 me ek number ban jaata hai, aur ek chhoti hash table uska slot dhoondhti hai.

> **Note:** Windows par save hui file apni lines `\r\n` se khatam karti hai. Tab `getline` aur `readLine` har line ke end par ek `\r` rakhte hain, aur note ek invisible `\r` ke saath print hoga. Hamare tests me ye nahi hai, par agar tumhari local test file Windows editor se aayi hai, to har line ke end se `\r` hata do.

### Lalchane wale galat raaste

**Galat raasta 1: sab kuch tokens ki tarah padho.** `cin >> cmd >> name` `add`, `sum`, `max` aur `show` ke liye kaam karta hai, aur blank lines bhi muft me skip kar deta hai, kyunki `>>` saara whitespace skip karta hai. To note ko bhi waise hi padhna natural lagta hai: `cin >> text`.

**Lekin ye galat jawab deta hai!** `>>` pehle space par ruk jaata hai. Example 1 me Ravi ka note `Flat` ban jaata hai. Phir reader `B-12,` ko agli command maanta hai, `ring` ko uske baad wali, aur aise hi, aur baad ka har jawab kho jaata hai. Token reader nahi bata sakta ki note kahan khatam hota hai, kyunki uske liye newline ka koi matlab nahi.

**Galat raasta 2: lines padho, phir `split()` aur join.** Ye version lines padhta hai, har ek ko Python ke `split()` ya Java ke `split(" +")` se kaatta hai, aur note ko `" ".join(words[2:])` se wapas banata hai. Example 1 par ye sahi hai. Example 2 par ye single spaces ke saath `sum of 3 tiffins: pay by UPI` print karta hai: `split()` bhool gaya ki words ke beech kitne spaces the. Sirf 1st aur 2nd space par kaato, aur baaki ko waisa hi rakho.

**Galat raasta 3: har line ko command maano.** Ye version line 1 ke baad theek `m` lines padhta hai. Java me blank line par `new StringTokenizer(line).nextToken()` `NoSuchElementException` phenkta hai, aur judge runtime error kehta hai. Python me `line.split()[0]` `IndexError` phenkta hai. C++ me khaali line par `line.substr(0, line.find(' '))` khaali command deta hai, kisi se match nahi karta, aur aakhri commands kabhi padhe nahi jaate. Blank lines skip karo, aur sirf baaki gino.

**Galat raasta 4: har sawaal ke liye list chalo.** Ye brute force hai. Ye sahi hai, aur lambi list par bahut sawaalon ke saath TLE leta hai.

**Galat raasta 5: `int` total.** Har number `int` me fit hota hai, to `int total` theek lagta hai. Example 3 me total wrap hokar -1294967296 ban jaata hai.

**Galat raasta 6: maximum ko 0 se shuru karo.** Example 2 me Dev ke paas -40 aur -15 hain, aur 0 se shuru hone wala maximum 0 print karta hai. Use pehle number se shuru karo, jo `count = 0` wala test karta hai.

**Galat raasta 7: Java me `flush()` bhoolna.** Program har jawab nikaal leta hai, par `main` khatam hote waqt output ka aakhri block abhi buffer me hai, aur Java use tumhare liye nahi likhta. Judge kuch nahi dekhta, ya end se pehle kata hua output.

### Tools kaise madad karte hain

Reading bugs dikhna aasaan hai jab tum print karo ki reader ne kya dekha. Debug output **stderr** par jaata hai, stdout par kabhi nahi, kyunki judge sirf stdout padhta hai:

```cpp
cerr << "line [" << line << "] cmd [" << cmd << "]\n";
```

Square brackets string ke ends par spaces dikhate hain, aur khaali string `[]` dikhti hai. Galat raasta 1 ke saath debug lines note ke theek baad `cmd [B-12,]` dikhati hain, aur bug saaf hai. Java me `System.err.println("[" + line + "]")` yahi karta hai, aur Python me `print(repr(line), file=sys.stderr)` chhupa hua `\r` bhi dikhata hai. Jab program sahi ho, debug lines reh sakti hain: judge stderr ignore karta hai. Par stderr par print karne me time lagta hai, to 10^5 lines wale submission se pehle unhe hata do.

> **Note:** Apne tests ke liye blank lines ko dikhne laayak banao. `cat -A in.txt` har line ke end par ek `$` dikhata hai, to 3 spaces ki line `   $` jaisi dikhti hai, aur Windows ka `\r` `^M` ki tarah dikhta hai.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya line 1 aise padhi gayi ki uska newline nakli pehli command na bane?
- Kya sirf spaces wali line ko blank maana gaya, sirf khaali line ko nahi?
- Kya blank lines command counter ko nahi chhooti?
- Kya note ka text 2nd space par kata aur phir bina chhede raha?
- Kya total 64-bit hai, aur kya `max` count 0 par `EMPTY` print karta hai?
- Kya jawab ikattha karke ek baar print hue, Java me `flush()` ke saath?

[[code-tabs]]

C++ aur Java code line by line match karte hain: line 1 padho, phir ek loop jo `m` commands hone tak ek baar me 1 line padhta hai, blank lines skip karta hai, 1st space dhoondhta hai, aur 5 commands handle karta hai. Dono har naam ke liye `count`, `total` aur `best` ek hash map me rakhte hain (C++ me `struct`, Java me `long[3]`), aur notes ek 2nd hash map me. C++ jawab ek `string` me ikattha karta hai, aur Java ek `PrintWriter` me jo end par flush hota hai. Python aur JavaScript pehle poore input ko lines me split karte hain, aur C 1 buffer ko chalta hai.

## Jaancho aur seekho

Chalo Example 1 par Python reference chalate hain aur counter, har naam ki state aur printed lines dekhte hain.

[[visual:log-lines-dry-run]]

Note apni poori line rakhta hai. 1st `add` Ravi ko 150 ka total deta hai, aur 2nd Priya ko 350. Khaali line skip hoti hai aur `done` 2 par rehta hai. 3 sawaal 150, 120 aur note print karte hain. 3 spaces wali line bhi skip hoti hai. Aakhri `add` ke baad Ravi ka sabse bada number 300 hai, aur Priya ka koi note nahi.

**Time complexity:** O(input size). Har line ek baar padhi aur kaati jaati hai, har number O(1) me handle hota hai, aur har sawaal 1 hash map lookup hai. Brute force O(m · s) hai, jahan `s` numbers ki ginti hai.

**Space complexity:** zyada se zyada O(input size): notes, aur har naam ke 3 numbers. Numbers khud nahi rakhe jaate.

Dilchasp baatein:

- **Pehle tay karo ki newline ka matlab kya hai.** Yahan wo command khatam karta hai aur note khatam karta hai, to reader ko lines ke saath kaam karna hai.
- **Bahar lines, andar tokens.** Poori line padho, aur sirf tab use todo, aur sirf utna jitna safe hai. `add` wale hisse me free text nahi, to wahan tokens theek hain.
- **Jawab rakho, history nahi.** Sawaal ko sirf count, total aur sabse bada chahiye, to hum numbers kabhi nahi rakhte.
- **Blank line ek asli case hai.** Wo khaali hai, ya spaces rakhti hai, aur wo pehle, aakhir me ya ek ke baad ek kai baar aa sakti hai.

Humne ise kaise test kiya:

- Brute force, jo har number rakhta hai aur lists chalta hai, ne har chhota test check kiya.
- Ek ke baad ek 2 ya 3 spaces wale notes, aur 100 characters ka note, split aur join karne wale reader ko pakadte hain.
- Command jaise dikhne wale notes, jaise `add b 2 5 6` ya `NO NOTE`, apni jagah khone wale reader ko pakadte hain.
- Khaali aur 1 se 3 spaces wali blank lines, shuru me, beech me aur end me, unhe command maanne wale reader ko pakadti hain.
- Sirf negative numbers ki lists, aur `k = 0` wali `add` lines, `max` check karti hain.
- 3 · 10^9 aur usse zyada ke totals `int` total pakadte hain.
- 1 list me 1.5 · 10^5 numbers aur 10^5 sawaalon wala test list chalne wale program ka time khatam kar deta hai.

Aam galtiyan:

- Note ko `cin >>` se padhna, jo 1 word leta hai.
- Note ko single spaces ke saath wapas banana.
- Blank lines ko commands ginna, ya sirf khaali line test karna aur spaces wali line nahi.
- Bache hue newline ke baare me soche bina `cin >> m` ko `getline` ke saath milana.
- Maximum ko 0 se shuru karna.
- Total ko `int` me rakhna.
- Java `PrintWriter` par `flush()` bhoolna.

Is chapter ke related problems: `mixed-reader-order` (jab tokens aur lines milte hain to bacha hua newline) aur `big-table-output` (ek bada table, jahan separators aur 64-bit cells verdict tay karte hain).

Interview follow-ups:

- **Agar note space se shuru ho sakta?** Tab text naam ke baad theek 1 space ke baad ka sab kuch hai, aur rule "2nd space par kaato" phir bhi kaam karta hai, jab tak hum text ko trim nahi karte.
- **Agar koi command minimum bhi pooch sakti?** Ek 4th value `low` rakho, `best` ki tarah update.
- **Agar `drop NAME` ko list ka aakhri number hatana ho?** Tab 3 values kaafi nahi, kyunki purana maximum wapas aa sakta hai. Numbers ko ek stack me rakho, aur har ek ke saath us tak ke stack ka maximum. Phir `drop` dono pop karta hai, aur `max` top padhta hai.
- **Agar input 10^8 bytes ki asli log file ho?** Use blocks me padho aur ek baar me 1 line handle karo, poori file memory me rakhe bina. Har naam ki state wahi rehti hai.

**Revision card:** poori lines padho, jo line khaali ya sirf spaces hai use skip karo, aur sirf baaki gino; command ko 1st space par aur note ke naam ko 2nd par kaato, aur line ka baaki hissa text ki tarah rakho, har space ke saath; `add` line ko tokens me todo; har naam ke liye count, 64-bit total aur sabse bada rakho, to `sum` aur `max` O(1) hain, aur count 0 par `max` `EMPTY` hai; saare jawab ek baar print karo, aur Java me flush karo; O(input size).

**Newline ko reader ka raasta dikhane do: pehle lines padho, har ek ko sirf wahan kaato jahan safe hai, aur free text, blank lines aur numbers sab sahi nikalte hain.**
