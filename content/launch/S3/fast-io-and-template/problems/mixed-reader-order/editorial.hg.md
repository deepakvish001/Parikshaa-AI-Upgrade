## Samasya

**Ek ginti `n`, `n` points ki ek line aur house ke naam wali ek line di hai. Naam bilkul waisa hi print karo, aur phir points ka total aur sabse bada single score.**

```
Input:
4
10 0 25 7
Shivaji House

Output:
Shivaji House
42 25
```

Naam poori line 3 hai, `Shivaji House`, apne space ke saath. Points jud kar 10 + 0 + 25 + 7 = 42 bante hain, aur sabse accha single score 25 hai.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Input me theek 3 lines hain, aur wo 2 tarah ki hain.** Lines 1 aur 2 me numbers hain. Line 3 me text hai.
- **Numbers token by token padhe ja sakte hain.** Unke beech ke spaces kaise dikhte hain isse fark nahi padta; hame sirf values chahiye.
- **Text ko poori line ki tarah padhna hai.** Naam me kai words, digits, aur ek line me 2 ya zyada spaces ho sakte hain. Sab kuch character-dar-character wapas aana chahiye.
- **Har score 0 ya usse zyada hai, aur kam se kam 1 event hai.** To best score saaf define hai, aur use 0 se shuru karna yahan safe hai.
- **Output theek 2 lines hai.** Naam, phir 2 numbers.

Hal pata nahi, par dhaancha pata hai:

```
read n -> read n numbers (add, keep the max) -> read line 3 whole -> print 2 lines
```

> **Note:** Ye chapter wo template banata hai jo tum har solution ke upar paste karte ho: C++ aur Java me fast input aur output. Yahan maths 1 sum aur 1 max hai. Saari mushkil ek hi input se numbers aur ek text line ko bina kuch khoye padhne me hai. Ek fast template jo text galat tareeke se padhta hai, pehle hi sample par fail ho jaata hai.

### Input ke sawaal

- Kitne numbers? **10^5 tak**, sab line 2 par. Wo line lagbhag 800 KB lambi ho sakti hai.
- 1 score kitna bada? **0 se 10^6 tak.**
- Total kitna bada ho sakta hai? 10^6 ke 10^5 scores 10^11 banate hain. Ye `int` ki limit 2147483647 se bahut aage hai, isliye total ko C++ me `long long` aur Java me `long` chahiye.
- Naam me kya ho sakta hai? **1 se 100 characters**: letters, digits aur spaces. Ye kabhi space se shuru ya khatam nahi hota, par andar spaces ki lambi kataar ho sakti hai, jaise `Rani  Laxmibai   House`.

### Output ke sawaal

- Kitni lines? **2.**
- Line 1 kya hai? **Naam, bina badle.** Pehla word nahi, single spaces se jode gaye words nahi.
- Line 2 kya hai? **2 integers**: total aur best, beech me 1 space.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** `4`, phir `10 0 25 7`, phir `Shivaji House` → `Shivaji House` aur `42 25`.

**Kyun ye example?** Ye sabse seedha case hai: 2 words ka naam, 1 space ke saath. Jo program naam ko token ki tarah padhta hai wo sirf `Shivaji` print karta hai. Jo program numbers ke turant baad `getline` se naam padhta hai wo ek khaali line print karta hai. Dono galtiyan yahan ek saath dikhti hain.

**Example 2:** `3`, phir `1000000 1000000 1000000`, phir `Rani  Laxmibai   House` → `Rani  Laxmibai   House` aur `3000000 1000000`.

**Kyun ye example?** Naam me `Rani` ke baad 2 spaces aur `Laxmibai` ke baad 3 spaces hain. Jo program naam ko words me tod kar phir 1 space se jodta hai wo `Rani Laxmibai House` print karta hai, jo insaan ko theek lagta hai aur phir bhi galat hai. Judge line ke andar har character compare karta hai.

**Example 3:** `1`, phir `0`, phir `Team 7` → `Team 7` aur `0 0`.

**Kyun ye example?** Sirf 1 event hai aur usme 0 points hain, isliye total aur best dono 0 hain. Naam me ek digit hai. Jo program "agla number" zyada baar padhta hai wo us `7` ko score samajh sakta hai. Wo text hai, aur naam ka hissa hai.

Haath se humne kya kiya? Humne pehli line padhi aur dekha kitne numbers aane hain. Wo numbers ek-ek karke padhe, ek running total rakha aur sabse bada yaad rakha. Phir aakhri line ko jaisi thi waisi copy kar diya, uske words ko dekhe bina. Padhne ke 2 alag tareeke: numbers ke liye tokens se, text ke liye poori lines se.

Observations:

- Numbers ko **token reader** chahiye: spaces aur newlines chhodo, 1 number padho.
- Text ko **line reader** chahiye: line ke end tak har character lo.
- Mushkil hissa wo pal hai jab hum pehli tarah se doosri tarah par switch karte hain.

### Brute force

Pehle kuch aisa likhte hain jiske sahi hone par hame poora bharosa ho. Python me ye lagbhag statement hi hai.

```
n = int(readline())
points = the numbers on readline()
name = readline() without its final newline
print(name)
print(sum(points), max(points))
```

Ye saaf taur par sahi hai. Har `readline` theek 1 line leta hai, isliye line 3 poori aati hai, har space ke saath. Ye O(n) hai, aur hum ise chhote tests ke checker ki tarah rakhte hain. Dilchasp hissa yahi kaam C++ aur Java me ek fast template ke saath karna hai, jahan readers `readline` jaisa behave nahi karte.

> **Note:** `cin >> x` ya `StringTokenizer` jaisa token reader spaces aur newlines ki har kataar ko 1 separator maanta hai. Numbers ke liye ye perfect hai aur text ke liye jaanleva. Ye `Rani  Laxmibai` aur `Rani Laxmibai` me fark nahi kar sakta, aur use nahi pata ki line kahan khatam hoti hai.

### Optimal

C++ ke liye plan ye raha.

```
ios::sync_with_stdio(false); cin.tie(nullptr);
cin >> n
repeat n times: cin >> p, total += p, best = max(best, p)
cin.ignore(numeric_limits<streamsize>::max(), '\n')
getline(cin, name)
print name, then total and best
```

`ignore` wali line kyun hai? Dekho `cin >> p` kya karta hai. Ye spaces aur newlines chhodta hai, 1 number ke digits padhta hai, aur us pehle character par ruk jaata hai jo digit nahi hai. Line 2 ke aakhri score ke baad wo character line ke end ka `'\n'` hai. `cin` use nahi khaata. Wo abhi bhi input ke aage intezaar kar raha hai.

Ab lalchaane wala galat mod. Koi numbers `cin >>` se padhta hai, phir text ke liye `getline(cin, name);` likhta hai, kyunki lines ke liye `getline` hi function hai. Wo dimaag me test karte hain, aur sahi lagta hai. **Lekin ye galat jawab deta hai!** `getline` agle `'\n'` tak padhta hai, aur agla `'\n'` wahi hai jo line 2 se bacha hai. To ye 0 characters padhta hai aur khaali string lautaata hai. Sample 1 par program ek khaali line print karta hai, phir `42 25`. Naam kabhi padha hi nahi jaata.

Fix hai pehle line 2 ka baaki hissa phenk dena. `cin.ignore(numeric_limits<streamsize>::max(), '\n')` agle `'\n'` tak har character chhod deta hai, use bhi milakar. Ab input ke aage naam ka pehla letter hai, aur `getline` poori line 3 le leta hai. Ek chhota fix jo tumhe dikhega wo hai `getline(cin >> ws, name)`. `ws` saara whitespace chhodta hai, jo bacha hua `'\n'` bhi hata deta hai. Yahan ye theek hai kyunki naam kabhi space se shuru nahi hota. Agar koi text line spaces se shuru ho sakti, to `ws` unhe bhi kha jaata, isliye `ignore` hi exact tool hai.

Doosra jaal wo hai jiske baare me chapter sabse zor se chetaata hai. Har fast C++ template ki pehli 2 lines `ios::sync_with_stdio(false);` aur `cin.tie(nullptr);` hain. Default me `cin` aur C ka `scanf` 1 input share karte hain, character by character, isliye tum unhe aaraam se mila sakte ho, par `cin` dheema hai. `sync_with_stdio(false)` wo link kaat deta hai. Uske baad `cin` ka apna buffer hota hai jise wo bade blocks me bharta hai, aur `scanf` apna alag buffer rakhta hai.

Ab socho ek template jo sync band karta hai, `cin` se `n` padhta hai, aur phir scores `scanf("%lld", &p)` se padhta hai kyunki kisi ne ek purana loop paste kar diya. Humne theek yahi apne judge par chalaaya. Sample 1 par `cin >> n` ne apna buffer poore input se bhar liya, jo pipe me ek saath aaya tha. Har `scanf` ko kuch nahi mila aur wo fail hua. Program ne print kiya:

```
10 0 25 7
0 0
```

Scores 0 rahe, aur `getline` ne line 2 ko naam ki tarah padh liya. 10^5 scores wale test par nateeja badal gaya: `cin` ne sirf kuch KB ka pehla block liya, isliye `scanf` line 2 ke beech me kahin se padhne laga. Total 49939567451 ki jagah 49343725623 aaya. Alag tarah se galat, par hamesha galat.

> **Note:** Output ki taraf bhi yahi batwaara hota hai. `sync_with_stdio(false)` ke baad `printf` aur `cout` ke 2 alag buffers hote hain. Humne ek program chalaaya jo naam `printf` se aur numbers `cout` se print karta tha. Sample 1 par output pehle `42 25` aur doosra `Shivaji House` tha, kyunki exit par `cout` ka buffer `printf` wale se pehle likha gaya. Niyam: sync band karne ke baad sirf `cin` aur `cout` use karo.

Doosri template line `cin.tie(nullptr)` ka kya? Default me `cin` `cout` se bandha hota hai: har read se pehle `cin` wo sab flush karta hai jo `cout` me pada hai. Insaan ke saath baatcheet me ye shareef hai, jise jawab type karne se pehle sawaal dikhna chahiye, par iski keemat har read par 1 flush hai. Unhe kholne se wo flushes hat jaate hain. Isse na padha gaya data badalta hai na tumhare apne output ka order, isliye yahan ye safe hai. Iska dhyaan sirf interactive problem me rakhna padta hai, jahan judge agli line bhejne se pehle tumhari line ka intezaar karta hai; wahan tum bheji gayi har line ke baad khud flush karte ho, `cout.flush()` ya `endl` se, kyunki koi aur nahi karega.

**Java.** Yahan fast template ek `BufferedReader` hai, aur plan ye hai:

```
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
n = Integer.parseInt(br.readLine().trim())
StringTokenizer st = new StringTokenizer(br.readLine())
repeat n times: p = Long.parseLong(st.nextToken()), total += p, best = max(best, p)
name = br.readLine()
```

`readLine()` hamesha 1 poori line uske `'\n'` ke bina lautaata hai, isliye chhodne ko kuch bacha nahi rehta. `StringTokenizer` sirf line 2 ko todta hai. Java me jaal hai popular template method `next()`, jo agla token deta hai aur current line khatam hone par nayi line padhta hai. Numbers ke liye ye badhiya hai. Agar tum naam ke liye `next()` call karo, to `Shivaji` milta hai, kyunki token pehle space par khatam hota hai. Hamara galat Java solution theek yahi karta hai.

Java ka doosra mashhoor jaal `Scanner` hai. `sc.nextInt()` ke baad `sc.nextLine()` khaali string lautaata hai, usi wajah se jaise `cin >>` aur `getline`: `nextInt()` line ka end bina padhe chhod deta hai. 10^5 numbers ke liye `Scanner` dheema bhi hai, isiliye hamare templates use kabhi use nahi karte.

**Python.** `sys.stdin.readline()` 1 line padhta hai aur uska `'\n'` rakhta hai. Sirf use hatao, `rstrip("\n")` se, seedhe `strip()` se nahi, jo line ke siron ke spaces bhi kaat deta. Naam ko kabhi `split()` mat karo: `" ".join(name.split())` `Rani  Laxmibai` ko `Rani Laxmibai` bana deta hai. Reference saara input ek baar padhta hai aur use `split("\n")` se lines me todta hai.

**JavaScript.** Saara standard input ek baar padho aur use `"\n"` par todo. Line 3 tab `lines[2]` hai, poori. Total zyada se zyada 10^11 hai, 2^53 se bahut neeche, isliye plain numbers exact hain.

**C.** C me sirf 1 input library hai, isliye mix karne ko kuch nahi. Numbers ke baad `scanf(" %100[^\n]", name)` naam padhta hai: shuru ka space line 2 ka end chhodta hai, aur `%[^\n]` line 3 ke end tak har character le leta hai.

## Code likho

Agar plan saaf hai, to code chhota hai. Pehle sanity checks:

- `sync_with_stdio(false)` ke baad kya kahin bhi `scanf`, `printf`, `getchar` ya `puts` nahi hai?
- Kya `getline` se pehle line 2 ka baaki hissa chhoda gaya?
- Kya naam poori line ki tarah padha gaya, kabhi token ki tarah nahi?
- Kya `total` aur `best` 64-bit hain?
- Kya output ek baar, `'\n'` ke saath, bana aur ek baar print hua?

[[code-tabs]]

C++ code `n` aur scores `cin` se padhta hai, total aur best rakhta hai, line 2 ka end `cin.ignore` se chhodta hai, aur naam `getline` se padhta hai. Java code saari 3 lines ke liye 1 `BufferedReader` aur sirf line 2 ke liye ek `StringTokenizer` use karta hai. Python version poore input ko lines me kaatta hai aur line 3 ko chhoota nahi.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur dekhte hain numbers andar jaate hain aur naam poora bahar aata hai.

[[visual:slip-dry-run]]

Event 1 10 points deta hai, to total 10 aur best 10 hai. Event 2 0 deta hai, isliye kuch nahi badalta. Event 3 25 deta hai: total 35 hai aur best 25 ban jaata hai. Event 4 7 deta hai: total 42 hai, aur best 25 rehta hai. Phir line 3 poori `Shivaji House` ki tarah padhi jaati hai, space milakar 13 characters. Jawab `Shivaji House` hai, phir `42 25`.

### Ghar par check karo

Screen par spaces dikhte nahi, isliye unhe aise tool se test karo jo unhe dikhaye. Sample 2 ko `in2.txt` me save karo aur chalao:

```
g++ -std=c++17 -O2 main.cpp -o main
./main < in2.txt | cat -A
```

`cat -A` har line ke end par ek `$` print karta hai aur doosre chhupe characters bhi dikhata hai. Sahi program `Rani  Laxmibai   House$` aur `3000000 1000000$` print karta hai. Tum 2 aur 3 spaces aankhon se gin sakte ho. Khaali-`getline` wala bug ek aisi line dikhata hai jo sirf `$` hai. Windows file `^M$` dikhati hai, jo chhupa hua `'\r'` hai. Agar naam single spaces ke saath aaya, to wo bhi turant dikh jaata hai.

Sample 3 ke liye `in3.txt` ke saath yahi karo. Naam `Team 7` ek digit par khatam hota hai, isliye ye accha check hai ki digit naam me hi rahe aur numbers me na ghuse. Har submit se pehle dono samples aise chalao; isme 10 seconds lagte hain.

**Time complexity:** O(n + L), jahan L naam ki length hai. Har score ek baar padha jaata hai aur naam ek baar copy hota hai.

**Space complexity:** Input buffer ke alawa O(1). Hum scores kabhi store nahi karte, sirf total aur best.

Dilchasp observations:

- **Token reader aur line reader 2 alag tools hain.** Pehla numbers ke liye, doosra text ke liye use karo, aur jaano ki haath me kaunsa hai.
- **Bacha hua newline switch-over ka classic bug hai.** Ye C++ me (`cin >>` phir `getline`) aur Java me (`nextInt()` phir `nextLine()`) dikhta hai.
- **`sync_with_stdio(false)` ek vaada hai.** Tum vaada karte ho ki sirf C++ streams use karoge. Use todo, aur 2 buffers us order me padhte ya likhte hain jo tumne socha nahi tha.
- **Line ke andar ke spaces compare hote hain.** Hamara judge line ke end ke spaces maaf karta hai, par andar ke nahi, isliye `Rani  Laxmibai` ko dono rakhne honge.

Humne kaise test kiya:

- Brute force ne, jo `readline` se padhta hai, har chhota test check kiya.
- 2 se 4 spaces ki kataar wale naam har us reader ko pakadte hain jo naam ko words me todta hai.
- Digits wale naam, jaise `Team 7` aur `10 20`, us code ko pakadte hain jo unhe aur numbers samajhta hai.
- 10^6 ke 10^5 scores wale tests total ko 10^11 tak le jaate hain aur line 2 ko lagbhag 800 KB ka banate hain, isliye `cin` aur `scanf` sach me buffer ke liye ladte hain.
- Har test me naam hai, isliye khaali-`getline` wala bug sab par fail hota hai.

Aam galtiyan:

- `cin >>` ke turant baad `getline`, bina `cin.ignore` ke.
- `ios::sync_with_stdio(false)` ke baad `scanf` ya `printf`.
- Naam `cin >> name`, `next()` ya `split()` se padhna.
- Python me naam wali line par `strip()` jab sirf newline hatani ho.
- Total ke liye `int`.
- Java me `Scanner` ke saath `nextInt()` aur phir `nextLine()`, jo C++ wale `getline` ki tarah hi khaali naam lautaata hai.

Is chapter ke related problems: `names-after-count` (ek ginti ke baad aur text lines) aur `command-lines-reader` (aisi lines jinka pehla word batata hai ki baaki kaise padhna hai).

Interview follow-ups:

- **Agar file Windows par save hui ho, har line ke end par `"\r\n"` ke saath?** Tab C++ me `getline` naam ke end par ek `'\r'` rakhta hai, aur print hue naam me ek invisible extra character hota hai. C++ reference ehtiyaat ke liye aakhri `'\r'` hata deta hai; Java ka `readLine()` use pehle se hata deta hai.
- **Agar 1 file me `q` slips hon, har ek ki apni ginti, points aur naam?** Wahi 3 steps ek loop me lapet do. Har `getline` se pehle wala `ignore` aur bhi zaroori ho jaata hai, kyunki ab bhoola hua newline pehli slip ke baad har slip tod deta hai.
- **Agar events ki ginti na di ho aur line 2 bas khatam ho jaaye?** Line 2 ko `getline` ya `readLine()` se poora padho, phir use `stringstream` ya `StringTokenizer` se todo, aur tokens gino.

**Revision card:** numbers token reader se, text line reader se. C++ me, `sync_with_stdio(false)` ke baad, sirf `cin` aur `cout`; `getline` se pehle `cin.ignore(numeric_limits<streamsize>::max(), '\n')` call karo. Java me, 1 `BufferedReader`: lines ke liye `readLine()`, numbers ki line ke liye `StringTokenizer`. Total 64 bits me.

**Numbers ko tokens ki tarah aur text ko poori lines ki tarah padho, beech ka newline chhodo, aur sync band karne ke baad `scanf` ko `cin` ke saath kabhi mat milao.**
