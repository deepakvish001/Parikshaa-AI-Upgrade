## Samasya

**Ek number `n` aur phir `n` poore naam diye hain, har line me 1. Naamon ko surname (aakhri word) ke hisaab se group karo: surnames alphabetical order me print karo, har ek ke saath uski ginti, aur uske baad uske naam input order me.**

```
Input:
6
Asha Rao
Vikram Singh Rathore
Meera Rao
Kabir
Neha Rathore
Arjun Rao Patil

Output:
Kabir 1
Kabir
Patil 1
Arjun Rao Patil
Rao 2
Asha Rao
Meera Rao
Rathore 2
Vikram Singh Rathore
Neha Rathore
```

Surnames hain Rao, Rathore, Rao, Kabir, Rathore aur Patil. Alphabetical order me families Kabir, Patil, Rao aur Rathore hain. Kabir ka naam 1 word ka hai, isliye uska surname uska poora naam hai. Arjun Rao Patil Patil family me hai, Rao me nahi: sirf aakhri word ginta hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Pehli line me sirf `n` hai.** Ye ek number hai, aur uske digits ke theek baad ek line break aata hai.
- **Agli `n` lines me se har ek 1 poora naam hai.** Naam me 1 se 4 words hain, beech me 1 space. Spaces naam ka hissa hain aur bilkul waise hi wapas print hone chahiye.
- **Surname aakhri word hai.** 1-word naam ka surname khud wo naam hai. Beech ka word kabhi nahi ginta, chahe wo surname jaisa dikhe.
- **Families surname ke alphabetical order me print hoti hain.** Har word capital letter se shuru hota hai aur phir small letters, isliye plain string comparison dictionary order deta hai. Jo chhota surname kisi lambe surname ki shuruaat hai wo pehle aata hai: `Shah` pehle, `Shahane` baad me.
- **Family ke andar naam input order me rehte hain.** First names ko hum sort nahi karte.

Hal pata nahi, par dhaancha pata hai:

```
read n -> read n whole lines -> cut off the last word of each -> group -> print groups in order
```

> **Note:** Ye chapter input aur output template ke baare me hai. Yahan template apne sabse purane jaal se milta hai: number ko token reader se padhna, aur phir poori lines ko line reader se padhna. Grouping aasaan hai; naamon ko sahi padhna hi asli problem hai.

### Input ke sawaal

- Kitne naam? **2 · 10^4 tak.** Koi bhi sorting tareeka kaafi fast hai.
- Ek naam kitna lamba? **Zyaada se zyaada 40 characters**, 1 se 4 words, har word 1 se 12 letters.
- Kya 2 logon ka poora naam same ho sakta hai? **Haan.** 1 school me 2 bachchon ka naam Asha Rao ho sakta hai. Dono lines print hoti hain.
- Kya extra spaces hain? **Nahi.** Line ke shuru ya end me koi space nahi, aur words ke beech theek 1 space.

### Output ke sawaal

- Header line kya hai? Surname, 1 space, aur us family ke naamon ki ginti, jaise `Rao 2`.
- Header ke baad kya aata hai? Theek utni lines, poore naam, input order me.
- Total kitni lines? `n` naam wali lines plus har family ka 1 header.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** sample ke 6 naam → `Kabir 1`, `Kabir`, `Patil 1`, `Arjun Rao Patil`, `Rao 2`, `Asha Rao`, `Meera Rao`, `Rathore 2`, `Vikram Singh Rathore`, `Neha Rathore`.

**Kyun ye example?** Isme 1, 2 aur 3 words ke naam hain. Isme ek beech ka word hai, Arjun Rao Patil me Rao, jo ek asli surname bhi hai, isliye program ko aakhri word lena hai, pehla space jo dikhe wo nahi. Aur input ka pehla naam, Asha Rao, wahi hai jise toota hua reader kho deta hai ya khaali kar deta hai.

**Example 2:** `n = 1` aur naam `Ishaan Mehta` → `Mehta 1`, `Ishaan Mehta`.

**Kyun ye example?** Ye sabse chhota input hai jiske naam me space hai. Sirf 1 naam ke saath, 1 line peeche chalne wale reader ke paas chhupne ki jagah nahi: output poora galat hota hai, thoda sa nahi.

**Example 3:** `Ravi Shah`, `Ravi Shahane`, `Anil Shah`, `Ravi Kumar Shah` → `Shah 3`, `Ravi Shah`, `Anil Shah`, `Ravi Kumar Shah`, `Shahane 1`, `Ravi Shahane`.

**Kyun ye example?** 4 me se 3 log Ravi hain, isliye pehle word se grouping bilkul alag jawab deti hai. `Shah`, `Shahane` ki shuruaat hai, isliye ye 2 aise surnames ka order check karta hai jahan 1 doosre ka prefix hai. Aur Shah family ko input order Ravi, Anil, Ravi Kumar rakhna hai, alphabetical order nahi.

Hamare haathon ne kya kiya? Har line ke liye humne naam ka end dekha aur aakhri space ke baad wala word liya. Humne naam ko us surname ke neeche likha, pehle se likhe naamon ke neeche. End me humne surnames dictionary order me padhe.

Observations:

- Surname aakhri space ke baad ka sab kuch hai, ya space na ho to poori line.
- Surname se naamon ki list tak ka ek map saari grouping kar deta hai. List me append karna input order rakhta hai.
- Sorted map (C++ `map`, Java `TreeMap`) ya keys ka sort families ko alphabetical order me deta hai.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
for each name: surname = the text after the last space
families = the distinct surnames
repeat until families is empty:
    take the smallest surname s out of families
    print s and the number of names with surname s
    walk all names from the top; print each one whose surname is s
```

Ye saaf taur par sahi hai. Ye har family ke liye saare `n` naamon par ek baar chalta hai. 2 · 10^4 naamon ke saath, jo sab alag families ho sakte hain, worst case me ye 4 · 10^8 steps hain, jo Python ke liye bahut slow hai. Ise hum chhote tests ke checker ke roop me rakhte hain.

### Optimal

Surname se naamon ki list tak ka map use karo.

```
read n
for i = 1 to n:
    name = read 1 whole line
    surname = the part after the last space (the whole name if no space)
    groups[surname].append(name)
for each surname in sorted order:
    print surname, a space, the size of its list
    print every name of its list
```

Ye sahi kyun hai? Har naam theek 1 list me append hota hai, apne surname ki list me, isliye har family me theek uske naam hain. Naam usi order me append hote hain jisme padhe gaye, isliye har list input order me hai. Map, ya uski keys ka sort, surnames ko string order me deta hai, jo yahan dictionary order hai kyunki har word ki shakal ek jaisi hai. `n` naamon me se har ek 1 map operation leta hai, sorted map ke liye O(log n), isliye poora kaam O(n log n) plus input ki length hai.

Plan simple hai. Jaal reading code ki pehli 2 lines me hai.

Ye raha lalchaane wala galat mod. C++ me koi likhta hai:

```
int n;
cin >> n;
for (int i = 0; i < n; i++) getline(cin, name);
```

Ye perfect lagta hai: `>>` se number, phir `getline` se `n` lines. **Lekin ye galat jawab deta hai!** Sample 2 par program `Mehta 1` aur `Ishaan Mehta` ki jagah ` 1` aur ek khaali line print karta hai.

Kyun? Input ko waise dekho jaise program dekhta hai, 1 character ek baar me: `1`, ek line break, `I`, `s`, `h`, ... `>>` operator number se pehle ke spaces skip karta hai, digits padhta hai, aur pehle non-digit character par ruk jaata hai. Wo character line break hai, aur `>>` use input me chhod deta hai. Ab `getline` "agle line break tak" padhta hai. Agla line break wahin hai, isliye `getline` khaali string lautaata hai, line 1 ka bacha hua hissa. Loop use naam 1 gin leta hai. Sample 2 par loop sirf ek baar chalta hai, isliye asli naam `Ishaan Mehta` kabhi padha hi nahi jaata.

Sample 1 par bhi asar wahi hai. Naam 1 `""` ban jaata hai, uska surname `""` hai, jo sabse chhoti string hai, isliye output header ` 1` aur ek khaali line se shuru hota hai. Phir loop sirf 5 asli naam padhta hai, isliye aakhri naam, Arjun Rao Patil, kho jaata hai, aur poori Patil family gayab ho jaati hai.

> **Note:** Bug na `getline` me hai na `>>` me. Dono theek wahi karte hain jo wo vaada karte hain. Bug unhe milaane me hai: `>>` tokens me sochta hai aur line break peeche chhod deta hai; `getline` lines me sochta hai aur khaali line lautaane me khush hai. Jab bhi tum tokens se lines par switch karo, current line ka baaki hissa phenkna zaroori hai.

C++ me fix `cin >> n` ke baad 1 line hai:

```
cin.ignore(numeric_limits<streamsize>::max(), '\n');
```

Ye agle line break tak sab kuch skip karta hai, line break samet. Doosra fix hai line 1 ko bhi `getline` se padhna aur `stoi` se convert karna. Teesra, `getline(cin >> ws, name)`, pehle saara whitespace skip karta hai, line break samet; ye yahan sirf isliye chalta hai kyunki koi naam space se shuru nahi hota, isliye `ignore` zyaada safe aadat hai.

Java me `Scanner` ke saath yahi jaal hai. `sc.nextInt()` digits padhta hai aur line break se pehle ruk jaata hai, aur pehla `sc.nextLine()` line 1 ka khaali baaki hissa lautaata hai. Hamara galat Java solution bilkul yahi karta hai aur sample 2 par wahi ` 1` aur khaali line print karta hai. `Scanner` ke saath fix hai `nextInt()` ke theek baad ek extra `sc.nextLine()`. Behtar fix hai `Scanner` use hi na karna: har line `BufferedReader.readLine()` se padho, aur `n` ko `Integer.parseInt(br.readLine().trim())` se. `readLine()` hamesha poori line leta hai, line break samet, isliye agla `readLine()` theek pehle naam par shuru hota hai. `trim()` number ke baad bhatke hue space ya Windows `\r` se bachaata hai.

Doosra jaal naam ko 1 token ki tarah padhna hai. `cin >> name` agle space tak padhta hai. To `Asha Rao` 2 "naam" ban jaata hai, `Asha` aur `Rao`. Loop phir bhi `n` reads ke baad rukta hai, isliye list ke beech me ruk jaata hai, aur families words hain, log nahi. Sample 1 par wo program 6 families print karta hai, har ek me 1 naam: Asha, Meera, Rao, Rathore, Singh aur Vikram.

Teesra jaal sochne ki galti hai, padhne ki nahi: "naam 1 word ka hota hai". Ek Python solution jo lines sahi padhta hai par `line.split()[0]` rakhta hai, first name se group karta hai. Sample 1 par wo phir 6 families print karta hai: Arjun, Asha, Kabir, Meera, Neha aur Vikram. Har family galat hai, aur har print hua naam apna surname kho chuka hai.

> **Note:** Jab input me spaces wala text ho, koi logic likhne se pehle 3 cheezein check karo: number wali line kaise khatam hoti hai, kya tumhara reader spaces par rukta hai, aur 1-word value ke saath kya hota hai. Ye 3 sawaal is tarah ke lagbhag har bug ko dhoondh lete hain.

**C++.** Template: `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)`, phir `cin >> n`, phir `ignore` wali line, phir loop me `getline`. Surname `name.substr(sp + 1)` hai jahan `sp = name.rfind(' ')`, ya poora naam jab `rfind` `string::npos` lautaaye. `map<string, vector<string>>` surnames ko sorted rakhta hai. `'\n'` se print karo.

**Java.** Sab kuch `BufferedReader` se, har line ke liye 1 `readLine()`. 1-word naam ke liye `name.lastIndexOf(' ')` -1 lautaata hai, aur `substring(-1 + 1)` poora naam hai, isliye 1 line dono cases sambhaal leti hai. `computeIfAbsent` ke saath `TreeMap<String, ArrayList<String>>` families ko sorted order me banata hai. `PrintWriter` se print karo aur `out.flush()` se khatam karo.

**Python.** `sys.stdin.read().split("\n")` saari lines ek saath deta hai. Line 0 `n` hai, lines 1 se `n` naam hain, isliye bache hue line break ki koi chinta nahi. `name.split(" ")[-1]` aakhri word hai. Lists ka ek `dict` unhe group karta hai, aur `sorted(groups)` surnames order me deta hai.

**JavaScript.** Python jaisa hi: sab padho, `"\n"` par split karo, `lastIndexOf(" ")` aur `slice`, ek `Map`, aur keys par `sort()`. In plain letters ke liye default sort dictionary order hai.

**C.** Har line `fgets` se padho, line break hatao, aur `strrchr(name, ' ')` ke baad wale character ko point karo. Indexes ko `qsort` se surname ke hisaab se sort karo, aur barabar surnames ke liye index se, taaki har family input order me rahe.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- `n` padhne ke baad, kya line 1 ka baaki hissa phenka gaya (C++ `ignore`), ya line 1 poori line ki tarah padhi gayi (Java `readLine`, Python lines par split)?
- Kya har naam poori line ki tarah padha gaya, kabhi `>>` ya `next()` se nahi?
- Kya surname aakhri word hai, aur kya 1-word naam chalta hai?
- Kya family ke andar naam input order rakhte hain?
- Kya header line me surname aur ginti ke beech theek 1 space hai?

[[code-tabs]]

C++ code `n` padhta hai, line 1 ka baaki hissa phenkta hai, aur har naam `getline` se padhta hai. Ek `map` naamon ko group karta hai aur surnames ko order me rakhta hai. Java code har line `readLine()` se padhta hai, `TreeMap` se group karta hai, aur end me apna `PrintWriter` flush karta hai. Python version pehle poore input ko lines me todta hai, isliye line 1 aur naam shuru se alag hain.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur families ko bharte dekhte hain.

[[visual:family-dry-run]]

Asha Rao Rao list shuru karti hai. Vikram Singh Rathore Rathore list shuru karta hai; uska beech ka word Singh ignore hota hai. Meera Rao Asha ke baad Rao me judti hai. Kabir me koi space nahi, isliye uska surname Kabir hai. Neha Rathore Rathore me judti hai. Arjun Rao Patil Patil shuru karta hai. Phir surnames order me nikalte hain: Kabir 1 naam ke saath, Patil 1, Rao 2 aur Rathore 2. Har header ke baad uski list aati hai, usi order me jisme naam padhe gaye.

### Apni machine par bug kaise dekhein

Bacha hua line break screen par dikhta nahi, isliye use dikhne wala banao. C++ me test karte waqt har naam ko brackets ke beech `cerr` par print karo: `cerr << "[" << name << "]\n";`. Galat reader ke saath screen ki pehli line `[]` hoti hai. Wo khaali brackets ka joda hi poori bug report hai. `cerr` par print karna judge ka output saaf rakhta hai, isliye test karte waqt tum ise rehne bhi de sakte ho.

**Time complexity:** map operations ke liye O(n log n), plus padhne aur print karne ke liye input aur output ki length.

**Space complexity:** O(naamon ki total length), kyunki har naam ek baar store hota hai.

Dilchasp observations:

- **`>>` line break se pehle rukta hai; `getline` uske baad.** Wahi 1 character sahi aur galat program ka poora farak hai.
- **Sab kuch lines ki tarah padhna jaal se bachaata hai.** Line 1 ke liye Java `readLine()` aur Python ka `"\n"` par split kabhi aadhi padhi line nahi chhodte.
- **Khaali string sabse pehle sort hoti hai.** Isiliye toote reader ka output ek ajeeb header ` 1` se shuru hota hai.
- **1-word naam surname rule ka edge case hain.** C++ me `rfind` ka `npos` lautaana, aur Java me `lastIndexOf` ka -1 lautaana, dono ko poore naam tak le jaana chahiye.

Humne kaise test kiya:

- Brute force ne, jo har family ke liye saare naamon par chalta hai, har chhota test check kiya.
- Har test par naam 1 ko khaali karne wala reader pehle header ` 1` print karta hai aur aakhri naam kho deta hai, isliye dono galat readers har jagah fail hote hain, 1 naam wale test par bhi.
- Bahut saare 1-word naamon wale tests bina space wala case check karte hain.
- Sha, Shah aur Shahane jaise surnames wale tests order check karte hain jab 1 surname doosre ki shuruaat ho.
- 3-word naamon wale tests, jinka beech ka word bhi surname hai, us program ko pakadte hain jo pehle space par kaat-ta hai.
- Tests jahan sabka 1 surname hai, ya kisi ka same nahi, grouping ke 2 extremes check karte hain.
- Sabse bade tests me 40 characters tak ke 2 · 10^4 naam hain.

Aam galtiyan:

- `cin >> n` ke theek baad `getline`, bina `cin.ignore` ke.
- `Scanner.nextInt()` ke baad `nextLine()`.
- Poora naam `cin >> name` ya `Scanner.next()` se padhna.
- Pehle word ko, ya pehle space ke baad wale word ko, surname maan lena.
- Family ke andar naamon ko sort karna.
- Header line par ginti bhool jaana.

Is chapter ke related problems: `command-lines-reader` (count ke baad spaces wali aur lines) aur `flush-before-exit` (template ka output wala hissa).

Interview follow-ups:

- **Agar input file Windows par save hui ho, `\r\n` line ends ke saath?** Tab `getline` se padha har naam ek chhupe `\r` par khatam hota hai, aur `Rao\r` `Rao` se alag surname hai. Har `getline` ke baad aakhri `\r` hata do. Java ka `readLine()` `\r\n` pehle hi hata deta hai, aur Python ka `splitlines()` bhi.
- **Agar count wali line me `n` ke baad spaces ya comment ho sakta ho?** `cin.ignore(..., '\n')` phir bhi chalta hai, kyunki ye line ka poora baaki hissa phenk deta hai, usme jo bhi ho. Isiliye ye `cin.ignore()` se sirf 1 character ignore karne se zyaada safe hai.
- **Agar family ke andar naam bhi sort karne hon?** Print karne se pehle har list sort karo. Stable sort ke saath input order tab sirf identical naamon ke beech faisla karta hai, jo waise bhi same print hote hain.
- **Agar `n` na ho, aur naam bas input ke end tak chalte rahein?** Reader par hi loop karo: C++ me `while (getline(cin, name))`, Java me `while ((name = br.readLine()) != null)`. Agar file ek extra line break par khatam ho to khaali aakhri line skip karo, warna wo khaali naam ban jaati hai, wahi purana bug nayi jagah par.

**Revision card:** number wali line ke baad text lines: C++ me `cin >> n`, phir `cin.ignore(numeric_limits<streamsize>::max(), '\n')`, phir `getline`; Java me `Integer.parseInt(br.readLine().trim())`, phir har naam ke liye `readLine()`, kabhi `Scanner.nextInt()` + `nextLine()` nahi; Python me poore input ko lines par split karo. Surname aakhri space ke baad ka hissa hai. Lists ka sorted map grouping O(n log n) me karta hai.

**Number padhne ke baad, agli line padhne se pehle uski line ka baaki hissa phenk do.**
