## Samasya

**`n` aur phir `n` integers diye hain jo lines par kisi bhi layout me bikhre hain (ek line par kai numbers, extra spaces, khaali lines). Unka sum print karo, aur phir sabse bada number uski pehli position ke saath.**

```
Input:
7
  4 -2

15
   -7  15 3
 
8

Output:
36
15 3
```

7 numbers, order me, 4, -2, 15, -7, 15, 3 aur 8 hain. Unka sum 36 hai. Sabse bada 15 hai. Ye number 3 ki jagah aata hai aur phir number 5 ki jagah; pehli baar wala ginta hai, isliye jawab `15 3` hai. Khaali line aur sirf 1 space wali line me koi number nahi.

## Samasya samjho

Turant code par mat koodo. Pehle statement dheere padhte hain aur har zaroori baat nikaalte hain.

Statement ko tod kar dekho:

- **Line 1 me sirf `n` hai.** Uske baad theek `n` integers aate hain.
- **Numbers ka layout free hai.** Ek line me 0, 1 ya bahut saare numbers ho sakte hain. Numbers ke beech 1 ya zyaada spaces, line ke shuru ya end me spaces, aur khaali ya sirf spaces wali lines ho sakti hain. Isme se kuch bhi numbers ki list nahi badalta.
- **Numbers negative ho sakte hain.** To sabse bada number bhi negative ho sakta hai.
- **Positions 1 se gini jaati hain, padhne ke order me.** Numbers ko baayein se daayein, upar se neeche padho, aur unhe 1, 2, 3, ... number do; wo kis line par hain isse farak nahi padta.
- **Tie pehli baar aane wale ko jaata hai.** Agar sabse badi value ek se zyaada baar aaye, to sabse chhoti position print karo.

Hal pata nahi, par dhaancha pata hai:

```
read n -> read n numbers, wherever they are -> add them up and track the largest -> print 2 lines
```

> **Note:** Ye chapter input template ke baare me hai. Zyaadatar judges sirf ye vaada karte hain ki "numbers whitespace se alag hain", aur whitespace ka matlab spaces aur line breaks dono hai. Lines me sochne wala reader aise input par toot jaata hai; tokens me sochne wala reader layout ko notice bhi nahi karta. Ye problem layout ko utna gadbad banati hai jitna rules allow karte hain.

### Input ke sawaal

- Kitne numbers? **2 · 10^5 tak.**
- 1 number kitna bada? **-10^9 se 10^9 tak.** 1 number `int` me aata hai.
- Sum kitna bada? Size me 2 · 10^5 · 10^9 = 2 · 10^14 tak. Ye `int` me nahi aata. 10^9 ke 3 numbers bhi 3 · 10^9 banate hain, 2147483647 ke paar. Sum ko C++ me `long long` aur Java me `long` chahiye.
- Kya line me sirf spaces ho sakte hain? **Haan.** Aur line spaces se shuru ho sakti hai.

### Output ke sawaal

- Kitni lines? **2.** Line 1 sum hai. Line 2 sabse bada number, 1 space, aur uski pehli position.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhote cases haath se hal karte hain, aur dekhte hain hamare haath kya karte hain.

**Example 1:** upar wala sample → `36` aur `15 3`.

**Kyun ye example?** Isme har tarah ka gadbad layout hai: spaces se shuru hone wali line, 2 numbers wali line, khaali line, double spaces ke saath 3 numbers wali line, sirf ek space wali line. Isme maximum ka tie bhi hai, positions 3 aur 5 par 15, isliye pehli position jeetni chahiye.

**Example 2:** `n = 3`, phir line 2 par `-5` aur line 3 par `-1 -9` → `-15` aur `-1 2`.

**Kyun ye example?** Har number negative hai, isliye sabse bada -1 hai, 0 nahi. Jo program apna maximum 0 se shuru karta hai wo yahan `0 0` print karta hai. Line 3 me 2 numbers hain, isliye har line se 1 number lene wala reader us par crash hota hai.

**Example 3:** `n = 4`, phir 2 lines par 1000000000 ke 4 numbers → `4000000000` aur `1000000000 1`.

**Kyun ye example?** Har number `int` me aata hai, par sum, 4000000000, nahi aata. Saare 4 numbers tie hain, isliye position 1 hi rehni chahiye.

Hamare haathon ne kya kiya? Humne numbers ek-ek karke padhe aur line breaks kahan the ise ignore kiya. Humne running sum rakha. Humne ab tak ka sabse bada number aur use kahan dekha ye rakha, aur use tabhi badla jab strictly bada number aaya.

Observations:

- Kaam waisa hi hai jaise saare `n` numbers 1 line par hon. Sirf padhna alag hai.
- 3 numbers rakhna kaafi hai: sum, ab tak ka sabse bada aur uski position.
- Sabse bada pehle number se (ya -10^9 se neeche ki value se) shuru hona chahiye, 0 se nahi.
- "Strictly bada" tie me pehli position rakhta hai.

### Brute force

Chalo pehle kuch aisa likhte hain jiske sahi hone par hume poora bharosa ho. Ye definition ko shabd-ba-shabd follow karta hai.

```
find every integer in the whole text, in order
a = the n integers after the first one
sum = add all of a
best = the largest of a (walk a once)
pos = walk a from the start until a value equals best
print sum, then best and pos
```

Ye saaf taur par sahi hai aur pehle se fast hai, O(n). Ye hamara checker hai: ye poore text par regular expression se numbers dhoondhta hai, jo references se padhne ka bilkul alag tareeka hai, isliye 1 me padhne ka bug doosre me chhup nahi sakta.

### Optimal

Plan token reader ke saath 1 pass hai.

```
n = next token
sum = 0
for i = 1 to n:
    x = next token
    sum = sum + x
    if i == 1 or x > best: best = x; pos = i
print sum
print best, a space, pos
```

Ye sahi kyun hai? Token reader numbers ko padhne ke order me lautaata hai, unke beech ke spaces aur line breaks kuch bhi hon. To `x` numbers 1 se `n` tak order me chalta hai. Har number ek baar juda, isliye `sum` total hai. Maximum ke liye: number 1 ke baad `best` number 1 hai. Uske baad wo sirf strictly bade number par badalta hai, isliye `best` hamesha ab tak ka sabse bada hai, aur `pos` wahan hai jahan wo value pehli baar aayi: baad ki barabar value `x > best` me fail hoti hai. Poora kaam O(n) hai, aur samay padhne me jaata hai.

Asli sawaal ye hai ki har language me "next token" ka matlab kya hai.

Ye raha lalchaane wala galat mod. Ek Java programmer statement padhta hai, "n numbers" dekhta hai, aur wo loop likhta hai jo usne kai baar likha hai:

```
int n = Integer.parseInt(br.readLine().trim());
for (int i = 1; i <= n; i++) {
    long x = Integer.parseInt(br.readLine().trim());
    ...
}
```

Har line me 1 number wale test par ye chalta hai. **Lekin ye galat jawab deta hai!** Sample 1 par ye jawab tak nahi deta. `n` ke baad pehla `readLine()` `"  4 -2"` lautaata hai, `trim()` use `"4 -2"` banata hai, aur `Integer.parseInt("4 -2")` throw karta hai:

```
Exception in thread "main" java.lang.NumberFormatException: For input string: "4 -2"
```

Program crash hota hai, aur judge runtime error batata hai. Khaali line bhi ise isi tarah crash karti hai, kyunki `Integer.parseInt("")` bhi throw karta hai: `For input string: ""`. Aur agar numbers `n` se kam lines me bhare hon, to input ke end par `readLine()` `null` lautaata hai, aur `null.trim()` `NullPointerException` throw karta hai.

> **Note:** `readLine()` tumhe line deta hai, number nahi. Ye sahi tool hai jab problem lines ki baat kare, jaise spaces wale naam. Jab problem "whitespace se alag" numbers ki baat kare, line sirf packing hai. Use tokens me todo, aur nayi lines tabhi padho jab current line ke tokens khatam ho jaayein.

Java reference theek yahi karta hai, 3 lines ke helper ke saath:

```
static String next() throws IOException {
    while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
    return st.nextToken();
}
```

`StringTokenizer` line ko spaces par todta hai aur tukde ek-ek karke deta hai. Extra spaces kabhi khaali tukde nahi banate. Khaali line ya spaces wali line me koi token nahi, isliye `while` bas agli line padh leta hai. 6 numbers wali line `next()` ki 6 calls serve karti hai. Ye helper aage poore course me Java template ka hissa hai. Ek aur aam choice `StreamTokenizer` hai, jo numbers ko stream se seedha ek `double` field `nval` me padhta hai; ye fast hai aur layout bhi ignore karta hai, par `double` integers ko sirf 2^53 tak exact rakhta hai, isliye 10^18 jaisi values ke liye ise use mat karo.

Doosra jaal Python me hai, aur ye wahi idea chhote roop me hai:

```
n = int(input())
a = list(map(int, input().split()))
```

`input()` 1 line padhta hai. To `a` me sirf line 2 ke numbers hain. Sample 1 par line 2 `  4 -2` hai, to `a = [4, -2]`, aur program `2` aur `4 1` print karta hai. Ye crash nahi hota, jo aur bura hai: ye ek galat jawab print karta hai jo theek lagta hai. Agar line 2 khaali ho, `a` khaali hai aur `max(a)` `ValueError` raise karta hai. Fix hai sab kuch ek saath padhna: `data = sys.stdin.buffer.read().split()`. Bina argument ka `split()` spaces aur line breaks ke kisi bhi run par todta hai aur kabhi khaali strings nahi lautaata, isliye `data[0]` `n` hai aur `data[1..n]` numbers hain. Ye `input()` ko baar-baar call karne se kaafi fast bhi hai.

Teesra jaal type hai. Har number `int` me aata hai, isliye `int total` theek lagta hai. Example 3 par asli sum 4000000000 hai. 32 bits me ye 2^32 = 4294967296 se wrap hota hai, aur program 4000000000 - 4294967296 = -294967296 print karta hai. C++ me wo overflow undefined behaviour hai; Java me ye hamesha wrap hota hai. Sum ke liye `long long` ya `long` use karo.

Chautha jaal maximum ki shuruaat hai. Bahut log aadat se `best = 0` likhte hain. Example 2 par koi number 0 se bada nahi, isliye `best` kabhi nahi badalta aur program `0 0` print karta hai. Pehle number se shuru karo, jaise references `i == 1 || x > best` se karte hain.

**C++.** `cin >> x` number se pehle har space aur line break pehle hi skip karta hai. To plain loop `for (i = 1..n) cin >> x;` gadbad layout ko sahi padhta hai, bina extra code ke. Template lines `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ise fast banati hain. Yahan `getline` use mat karo: tumhe har line khud todni padegi, aur tum wahi khaali-line problems se miloge jo Java loop me thi.

Kya line reader ko sahi banaya ja sakta hai? Haan: har line `getline` se padho, use `stringstream` me daalo, aur stream se `>>` se numbers padho jab tak wo khaali na ho; `n` numbers milne tak agli line par chalte raho. Ye sahi hai, kyunki andar wala `>>` phir se token reader hai. Par ye code ki 6 lines hain jo wahi karti hain jo 1 `cin >> x` pehle se karta hai, aur har extra line bug ki ek jagah hai. Lines tabhi use karo jab line khud matlab rakhti ho.

**Java.** Upar wale `next()` helper ke saath `BufferedReader`, har number ke liye `Long.parseLong(next())`, sum `long` me, aur end me flush hua `PrintWriter`.

**Python.** 1 call: `sys.stdin.buffer.read().split()`, phir har token par `int()`. Integers kabhi overflow nahi hote.

**JavaScript.** `readFileSync(0, "utf8").split(/\s+/)` whitespace ke kisi bhi run par todta hai. Shuru ka space ya aakhri line break shuru ya end me ek khaali string chhodta hai, isliye `.filter(Boolean)` unhe hata deta hai. Sum size me zyaada se zyaada 2 · 10^14 hai, 2^53 se neeche, isliye plain `number` exact hai.

**C.** `scanf("%lld", &x)` number se pehle whitespace skip karta hai, bilkul `cin >>` ki tarah. `%lld` se print karo.

## Code likho

Plan saaf ho to code chhota hai. Pehle sanity checks:

- Kya har number token ki tarah padha gaya, kabhi poori line ki tarah nahi?
- Kya reader khaali line, spaces wali line aur spaces se shuru hone wali line ko jhel leta hai?
- Kya sum `long long` (C++) ya `long` (Java) hai?
- Kya maximum pehle number se shuru hota hai, 0 se nahi?
- Kya test `x > best` hai, taaki tie pehli position rakhe?
- Kya positions 1-based hain?

[[code-tabs]]

C++ code plain template hai: `cin >> n`, phir `n` baar `cin >> x`, sum `long long` me. Java code har token `next()` se padhta hai, jo zaroorat par nayi lines kheenchta hai aur khaali lines skip karta hai. Python version poora input 1 call me padhta hai aur use tokens me todta hai.

## Jaancho aur seekho

Chalo code ko sample 1 par chalaate hain aur tokens ko aate dekhte hain, wo kisi bhi line par hon.

[[visual:tokens-dry-run]]

Number 1 4 hai: sum 4 hai aur sabse bada position 1 par 4 hai. Number 2 -2 hai: sum 2 hai. Khaali line koi token nahi deti, aur reader bas aage badh jaata hai. Number 3 15 hai, 4 se strictly bada, isliye sabse bada position 3 par 15 ban jaata hai; sum 17 hai. Number 4 -7 hai: sum 10. Number 5 phir 15 hai, tie, isliye position 3 hi rehti hai; sum 25. Number 6 3 hai: sum 28. Sirf space wali line koi token nahi deti. Number 7 8 hai: sum 36. Program `36` aur `15 3` print karta hai.

### Apni machine par jaal kaise dekhein

Line reader ka bug sirf gadbad input par dikhta hai, isliye ek banao. Sample 1 ko `in1.txt` me save karo aur submit se pehle har solution us par chalao: `java Main < in1.txt`. Agar tum sirf apne saaf input se test karte ho, har line me 1 number, to line reader pass ho jaata hai. Kisi bhi input ki gadbad copy banane ka ek jaldi tareeka hai saare numbers 1 line par daalna, aur ek aur copy har line me 1 number ke saath, aur check karna ki tumhara program dono par same jawab print kare.

**Time complexity:** O(n) kaam, plus input ek baar padhna. Har number ek baar padha, ek baar joda aur ek baar compare hota hai.

**Space complexity:** C++ aur Java me O(1), jo ek baar me 1 number padhte hain. Python aur JavaScript saare tokens rakhte hain, O(n).

Dilchasp observations:

- **Whitespace whitespace hai.** Token reader ke liye ek space, 3 spaces aur ek line break same separator hain.
- **Line reader lines ka tool hai.** Ise tab use karo jab line khud matlab rakhe, jaise spaces wale naam. Numbers ke liye lines ko tokens me todo.
- **Crash aur chupchaap galat jawab ek hi idea se aa sakte hain.** Java ka har-line-ek-number loop crash hota hai; Python ka 1-line `input().split()` chupchaap galat sum print karta hai. Dono aisa layout maan lete hain jiska statement ne kabhi vaada nahi kiya.
- **Maximum ko asli shuruaat chahiye.** 0 se shuru karna ek chhupa assumption hai ki numbers positive hain.

Humne kaise test kiya:

- Brute force ne, jo regular expression se numbers dhoondhta hai, har chhota test check kiya.
- Lagbhag har test me kai numbers wali lines aur khaali lines hain, jo har-line-ek-number reader ko crash karti hain.
- 1 se zyaada numbers wale har test me line 2 kabhi saare numbers nahi rakhti, isliye sirf line 2 padhna hamesha kuch numbers chhod deta hai.
- 10^9 ke paas ke numbers wale tests sum ko 3 numbers ke andar 2147483647 ke paar le jaate hain.
- Sirf negative numbers wale tests 0 se shuru hone wala maximum pakadte hain.
- Sirf 4 alag values wale tests maximum ko kai baar laate hain, jo pehli position check karta hai.
- 1 test me har line me theek 1 number hai, wo layout jo galat readers expect karte hain, ye dikhane ke liye ki references use bhi sambhaalte hain.
- Sabse bade test me 2 · 10^5 chhote numbers hain, lagbhag 500 KB input.

Aam galtiyan:

- Java me har number ke liye 1 `readLine()`.
- Python me ek baar `input().split()`, sirf 1 line padhna.
- Line ko kisi bhi whitespace ki jagah `" "` (1 space) par todna: `"4  -2".split(" ")` `["4", "", "-2"]` deta hai, aur khaali string `int()` ya `parseInt` ko tod deti hai.
- `int` sum.
- Maximum ki shuruaat `best = 0`.
- Positions 0 se ginna.

Is chapter ke related problems: `names-after-count` (jahan poori lines padhna sahi hai) aur `many-cases-template` (wahi token reader, kai test cases ke liye baar-baar).

Interview follow-ups:

- **Agar `n` na diya ho, aur numbers bas input ke end tak chalein?** Tokens tab tak padhte raho jab tak khatam na hon: C++ me `while (cin >> x)`; Java me `next()` ko `null` lautaane do jab `readLine()` `null` lautaaye; Python me poora `data` hi list hai. Ginti tab padhe gaye tokens ki sankhya hai.
- **Agar numbers 10^18 tak ho sakte hon?** Tab sum `long long` ke bhi paar ja sakta hai. Sum ke liye C++ me `__int128` use karo, ya Java me `BigInteger`; Python ko kuch nahi chahiye. Har number khud ab bhi `long long` aur `long` me aata hai, isliye `Long.parseLong` chalta rehta hai, par `StreamTokenizer` nahi, kyunki uska `double` 2^53 ke baad digits kho deta hai.
- **Agar input me tabs bhi ho sakte hon?** `cin >>`, `scanf`, Python ka `split()` aur JavaScript ka `\s+` sab tab ko whitespace maante hain. Bina doosre argument ka `StringTokenizer` bhi spaces, tabs aur line breaks par todta hai. Sirf haath se likha `split(" ")` toot-ta hai.
- **Agar line 1 me `n` aur pehle kuch numbers saath ho sakte hon?** Token reader ko farak nahi padta: `n` bas token 0 hai. Sirf wo program tootega jo line 1 ko `readLine()` aur `parseInt` se padhta hai, jo problem ke har number ko ek hi tarah padhne ki 1 aur wajah hai.

**Revision card:** "whitespace se alag n numbers" ka matlab koi bhi layout. Tokens padho, lines kabhi nahi: template lines ke baad C++ `cin >> x`; Java `BufferedReader` + `StringTokenizer` ek `next()` helper ke saath jo tokens khatam hone par nayi line padhe; Python `sys.stdin.buffer.read().split()`. Sum `long long` / `long` me rakho, maximum pehle number se shuru karo, aur use sirf strictly badi value par badlo.

**Numbers ko tokens ki tarah padho, lines ki tarah nahi: phir spaces, khaali lines aur line breaks ka farak padna band ho jaata hai.**
