## Samasya

**Numbers sirf do diye gaye digits use kar sakte hain. Unhe badhte kram me likho aur batao: `k`-va kaunsa hai? Queue use karo.**

```text
Input    Output
7 3 4    3
1        7
2        33
3        73
5
```

Digits 3 aur 7 ke saath list `3, 7, 33, 37, 73, 77, 333, …` hai. Digits `7 3` ki tarah aate hain: bada pehle.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan poochho: "kya digits sorted hain?" aur "jawab kitna bada ho sakta hai?" Input digits kisi bhi kram me deta hai, aur jawab 16 digits ka ho sakta hai. Dono sawaalon me jaal chhupa hai.

Chalo statement ko uske **key hisson** me todte hain:

- Token **sirf** do digits use karta hai, har ek jitni baar chahiye.
- Hume tokens **badhte kram** me chahiye aur **`k`-va**, 1 se gin kar.
- Digits **1 se 9 ke beech** hain: 0 nahi, to aage ke zeros ki koi dikkat nahi.
- Digits **kisi bhi kram** me aate hain.
- `k` `100000` tak jaata hai, aur jawab **16 digits** ka ho sakta hai.
- Statement **queue** maangta hai.

Koi logic likhne se pehle, chalo us function ka dhaancha likh lete hain jise hum bharenge:

```cpp
// a < b: the two digits. Returns the m smallest tokens, in increasing order.
vector<long long> buildTokens(int a, int b, int m);
```

Har line abhi nahi pata. Par ye pata hai ki hum list ek baar, sabse bade poochhe gaye `k` tak, bana sakte hain, aur phir har sawaal ka jawab list padh kar de sakte hain.

### Input ke baare me sawaal

- Kya `d1` `d2` se bada ho sakta hai? **Haan.** Hum pehle unhe sort karte hain.
- Kya do sawaal ek jaise ho sakte hain? **Haan.** Hum bas list do baar padhte hain.
- Kitne sawaal? **`40000` tak**, har ek me `k` `100000` tak.

### Kram ke baare me sawaal

- Kya `37` `73` se pehle hai? **Haan.** Dono do digits ke hain, aur `37 < 73`.
- Kya `77` `333` se pehle hai? **Haan.** Har 2-digit token har 3-digit token se chhota hai, kyunki digits kam se kam 1 hain.
- Kya kram tokens ko strings ki tarah sort karne jaisa hai? **Nahi.** Strings ki tarah `333` `37` se pehle aata. Hume numeric kram chahiye: chhota pehle, phir digits se.

### Output ke baare me sawaal

- Jawab me kitne digits ho sakte hain? `k = 100000` ke liye **16**. Ye `int` me nahi aata; `long long` / `long` me aata hai.
- Kya pehla token ek-digit number hai? **Haan**, chhota digit.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
digits 1 2:  1, 2, 11, 12, 21, 22, 111, 112, ...
```

**Kyun ye example?** Ye list ka aakaar dikhata hai: ek digit ke 2 numbers, phir do digits ke 4, phir teen digits ke 8. Aam taur par `L` digits wale `2^L` tokens hain.

```text
digits 4 2:  2, 4, 22, 24, 42, 44, ...
```

**Kyun ye example?** Digits bada pehle diye gaye hain. List phir bhi 2 se shuru hoti hai: hume digits sort karne hi honge.

```text
digits 8 9:  the 1022-nd is 999999999, the 1023-rd is 8888888888
```

**Kyun ye example?** Zyada se zyada 9 digits wale tokens ginti me `2 + 4 + … + 512 = 1022` hain. 1023-va token 10 digits ka hai, aur `8888888888` `2147483647`, sabse bade `int`, se bada hai. Sirf lagbhag hazaar tokens me hi `int` toot jaata hai.

Haath se chalane ke liye hum pehla sample lenge: usme digits ulte kram me hain aur ek-digit aur do-digit dono jawab hain.

Kuch observations:

- `L + 1` digits ka har token `L` digits ka ek token hai jiske ant me ek aur digit hai: `x` se `x · 10 + a` aur `x · 10 + b` bante hain.
- To tokens ek **tree** banate hain: root ke bachche `a` aur `b` hain, aur har token `x` ke do bachche hain.
- Chhota token hamesha lambe se chhota hai. Aur ek lambai ke tokens me numbers compare karna baayen se digit-digit compare karne jaisa hi hai.

### Har lambai ke kitne tokens?

Kuch banane se pehle ginna madad karta hai:

```text
digits  tokens of that length   tokens so far   last token number of that length
1       2                       2               2
2       4                       6               6
3       8                       14              14
10      1024                    2046            2046
16      65536                   131070          131070
```

Token number `k` ke theek `L` digits hain jab `2^L - 2 < k ≤ 2^(L+1) - 2`. Ye table code likhne se pehle teen baatein batata hai: hamari list me zyada se zyada `100000` entries hain, sabse lamba jawab 16 digits ka hai, aur `int` 10-digit tokens ke aas-paas kahin toot-ta hai.

### Brute force

Pehla idea `1, 2, 3, …` ginna aur wo numbers rakhna hai jinke saare digits allowed hain. Ye bahut zyada dheema hai: digits 8 aur 9 ke saath 100000-va token lagbhag `9.9 · 10^15` hai, to hume lagbhag `10^16` numbers jaanchne padte.

Ek behtar brute force 1 se 16 digits ke **saare** tokens seedhe likhta hai, phir unhe sort karta hai:

```python
allnums = []
for length in range(1, 17):
    for digits in product((d1, d2), repeat=length):
        allnums.append(int("".join(digits)))
allnums.sort()
```

Ye `2 + 4 + … + 65536 = 131070` numbers hain, sabse bade `k` se zyada. Ye sahi hai aur kaafi tez hai. Par jab `k` chhota ho to ye zaroorat se bahut zyada numbers banata hai, ise sort chahiye, aur ye wo structure use nahi karta jo humne abhi dekha. Queue wahi kaam kram me karti hai, bina kisi sort ke.

### Optimal

Chalo tree ko **level by level** chalein, chhota bachcha pehle. Queue theek yahi karti hai:

1. Digits sort karo: `a < b`.
2. Queue `[a, b]` se shuru karo.
3. Jab tak `m` tokens na mil jaayein, dohraao: front `x` pop karo, use agla token likho, aur peeche pehle `x · 10 + a` aur phir `x · 10 + b` push karo.

```python
def build_tokens(a, b, m):
    q = deque([a, b])
    tokens = []
    while len(tokens) < m:
        x = q.popleft()
        tokens.append(x)
        q.append(x * 10 + a)
        q.append(x * 10 + b)
    return tokens
```

Chalo pehle sample par haath se chalate hain: digits `7 3` sort hokar `a = 3`, `b = 7` bante hain, aur sabse bada `k` 5 hai, to `m = 5`.

```text
pop   token #   push              queue after
3     1         33, 37            [7, 33, 37]
7     2         73, 77            [33, 37, 73, 77]
33    3         333, 337          [37, 73, 77, 333, 337]
37    4         373, 377          [73, 77, 333, 337, 373, 377]
73    5         733, 737          [77, 333, 337, 373, 377, 733, 737]
answers: k=1 -> 3, k=2 -> 7, k=3 -> 33, k=5 -> 73
```

Doosre pop ke baad queue dekho: `[33, 37, 73, 77]`, chaaron 2-digit tokens, pehle se badhte kram me. Aur 3-digit tokens unke peeche jodte hain. Queue kabhi lambe token ko chhote se aage koodne nahi deti.

**Queue badhta kram kyun deti hai?** Do baatein, saath me, level by level saabit:

- Lambai `L` ke saare tokens lambai `L + 1` ke kisi bhi token se pehle queue chhodte hain. Lambai `L + 1` ke tokens tabhi push hote hain jab lambai `L` ke tokens pop hote hain, to wo hamesha unke peeche hain.
- Ek lambai ke tokens badhte kram me jaate hain. Maano lambai `L` ke tokens badhte kram `x1 < x2 < …` me jaate hain. Unke bachche kram `x1·10 + a, x1·10 + b, x2·10 + a, x2·10 + b, …` me push hote hain. `x1` ka har bachcha `x2` ke har bachche se chhota hai (pehle `L` digits faisla karte hain), aur `x·10 + a < x·10 + b` kyunki `a < b`. To agli lambai bhi badhte kram me jaati hai.

Dono baatein lambai 1 par sach shuru hoti hain (`a`, phir `b`), to har lambai ke liye sach hain.

> **Note:** Ye breadth-first kram hai. Queue tree ko level by level dekhti hai; stack pehle gehra jaata. Tum yahi idea graphs me miloge, jahan queue sabse paas ki jagahein pehle dhoondhti hai. Yahan "paas" ka matlab "sabse kam digits" hai.

Ab doosra sample, jo size ke baare me hai. Digits 8 aur 9 ke saath 1 se 9 digits ke tokens `2 + 4 + … + 512 = 1022` numbers hain, aur unme sabse bada `999999999` hai. To `k = 1022` `999999999` deta hai. Agla token 10-digit level shuru karta hai, aur sabse chhota 10-digit token das aathon wala hai: `8888888888`. 100000-va token 16-digit level me gehra hai. Hamare loop ko isme se kisi ki parwaah nahi: wo `100000` baar pop aur push karta hai, aur numbers sahi nikalte hain kyunki kram queue me hi bana hai.

Ek galat mod jo dekhne layak hai: queue ki jagah stack use karna.

```cpp
stack<long long> st;     // wrong here: deepest first
st.push(b); st.push(a);
// pop x, record it, push x*10 + b, then x*10 + a
```

Ye `3, 33, 333, 3333, …` deta hai: wo sabse chhote digit ke saath gehra jaata rehta hai aur kabhi 7 par wapas nahi aata. Doosra token 7 ki jagah 33 nikalta hai. **Seekh: container kram tay karta hai. Queue "saare chhote pehle" deti hai; stack "ek lambi chain pehle" deta hai.**

Stack itna bura kyun fail hota hai? Stack hamesha us item par kaam karta hai jo usne aakhir me push kiya. 3 pop karne ke baad wo 37 aur 33 push karta hai, aur turant 33 pop karta hai; 33 ke baad 337 aur 333 push karta hai, aur 333 pop karta hai; aur aise hi. Threes ki chain kabhi khatam nahi hoti, to 7 ki baari kabhi nahi aati. Queue ulta karti hai: aakhir me push hua item pehle push hue sab ke peeche rukta hai, to 7, jo bilkul shuru me push hua, doosra nikalta hai.

Doosra galat mod: digits sort na karna. `7 3` ko jaise diye waise use karne par queue `[7, 3]` se shuru hoti hai aur pehle 7 deti hai. Har level galat kram me nikalta hai.

Teesra: numbers ko `int` me rakhna. Digits 8 aur 9 ke saath 1023-va token `8888888888` fit nahi hota, aur `x * 10 + a` ghoom kar negative number ban jaata hai. Ye bug achchhe se chhupta hai: chhote `k` wala har test paas hota hai, aur pehla galat jawab lagbhag hazaar tokens ke baad hi aata hai. Isiliye hamare tests digits 8 aur 9 ke liye `k` theek 1023 ke aas-paas poochhte hain.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya queue shuru hone se pehle digits sorted hain? Haan: `a = min`, `b = max`.
- Kya hum `a` wala bachcha `b` wale bachche se **pehle** push karte hain? Haan.
- Kya hum list sirf ek baar, sabse bade `k` tak, banate hain? Haan, phir har sawaal ek lookup hai.
- Kya value 64-bit hai? Haan. JavaScript me tokens strings hain, aur "ek digit jodo" string jodna hai: queue ka kram wahi hai, aur kuch overflow nahi hota.
- Kya `k` 1-based hai? Haan: jawab `tokens[k - 1]` hai.

C me queue `head` index wala ek array hai. Har pop do numbers push karta hai, to `2m + 2` cells hamesha kaafi hain, aur ring nahi chahiye.

JavaScript version par ek note: uske tokens strings hain, aur queue bhi strings rakhti hai. `"37" + 3` `"373"` hai, `37 · 10 + 3` ko likhne jaisa hi. Kyunki queue ka kram is par nirbhar nahi ki numbers kaise rakhe gaye, strings bilkul usi kram me nikalti hain jisme numbers nikalte. String print karna saare 16 digits exact print karta hai, jabki `2^53` se upar ka JavaScript number apne aakhri digits kho deta.

Java me queue ek `ArrayDeque<Long>` hai. Har number ko `Long` me box karne ka thoda kharch hai, par `200000` pushes ke saath ye kaafi tez hai. C ki tarah `head` index wala saada `long[]` array aur bhi tez hota.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam kram ke baare me sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: har pop agla token deta hai aur apne do bachche peeche bhejta hai, to saare 2-digit tokens kisi bhi 3-digit se pehle nikalte hain.

[[visual:token-queue-dry-run]]

### Time complexity kya hai?

`K` tokens banana, jahan `K` sabse bada `k` hai, `K` pops aur `2K` pushes leta hai: `O(K)`. Phir har sawaal `O(1)` hai. Time complexity `O(K + t)` hai, sabse bade test ke liye lagbhag `100000 + 40000` steps.

### Space complexity kya hai?

Tokens ki list me `K` numbers hain, aur queue zyada se zyada lagbhag `K + 2` intezaar karte numbers rakhti hai: `O(K)`.

### Dilchasp observations

- Queue lagbhag utne numbers rakhti hai jitne baante ja chuke. Ye breadth-first kram ki keemat hai: poora agla level queue me rukta hai.
- Ek badhiya shortcut hai: `k + 1` ko binary me likho, aage ka 1 hatao, aur 0 ko `a` aur 1 ko `b` se badlo. `k = 5` ke liye `k + 1 = 110` binary me, 1 hataane par `10`, jo `73` banta hai. Ye isliye chalta hai kyunki queue ka kram level by level binary me ginna hi hai. Queue is pattern ko **dhoondhne** ka tareeka hai.
- Zyada se zyada `L` digits wale tokens ki ginti `2^(L+1) - 2` hai. Isi se hum jaante hain ki 100000-va token 16 digits ka hai: `2^16 - 2 = 65534 < 100000 ≤ 2^17 - 2`.
- Queue kabhi ek number do baar nahi rakhti. Har token ka theek ek parent hai (aakhri digit ke bina token), to wo theek ek baar push hota hai. Graphs me ye sach nahi, aur "visited" mark chahiye; yahan tree ka aakaar use bekaar bana deta hai.
- Agar koi digit 0 ho sakta, to tree ko root par dikkat hoti: `0` aur `00` asli tokens nahi hain. Hamare digits 1 se 9 hain, to har node asli number hai.

### Ye asli duniya me kahan dikhta hai

Cheezon ko "sabse chhota pehle, phir kram se" likhna kai jagah aata hai. Ek spell checker jo do edit door wale shabdon se pehle ek edit door wale saare shabd try karta hai, ek puzzle solver jo do move wali positions se pehle ek move wali saari positions try karta hai, aur ek network jo message padosiyon ke padosiyon se pehle saare padosiyon ko bhejta hai, sab isi tarah queue use karte hain. Har baar queue guarantee deti hai ki doori `L + 1` wala kuch bhi doori `L` wale sab se pehle nahi sambhala jaata. Is samasya me doori digits ki ginti hai.

### Apna code kaise jaancho

Submit karne se pehle ye chhote cases haath se try karo:

- Digits `2 1`, `k = 1, 2, 3`: `1, 2, 11` print hona chahiye.
- Digits `4 2`, `k = 3, 4, 5, 6`: `22, 24, 42, 44` print hona chahiye.
- Digits `8 9`, `k = 1023`: `8888888888` print hona chahiye, negative number nahi.
- Digits `6 7`, `k = 65535`: chhakkon se bana 16-digit number, `6666666666666666`, print hona chahiye.

### Queue ek sorted list hai, muft me bani

Queue ki brute force se ek baar aur tulna karo. Brute force saare `131070` tokens banata hai aur phir unhe sort karta hai, jisme lagbhag `131070 · 17` comparisons lagte hain. Queue sirf zaroori tokens banati hai, aur wo pehle se sorted nikalte hain. Wo do tokens ko kabhi compare hi nahi karti. Kram is se aata hai ki tokens **kaise** bante hain: chhota lambe se pehle, aur chhota digit bade se pehle. Ye aam pattern hai: agar tum items sahi kram me bana sakte ho, to unhe kabhi sort nahi karna padta.

### Aam galtiyan

- Do digits sort na karna.
- Bade digit ka bachcha pehle push karna.
- Queue (breadth-first) ki jagah stack (depth-first) use karna.
- Numbers ke liye `int`.
- Har sawaal ke liye list dobara banana: `40000 · 100000` steps, bahut zyada.
- `tokens[k - 1]` ki jagah `tokens[k]` padhna: sawaal 1 se ginte hain, list 0 se.

### Hamare tests kaunse edge cases jaanchte hain

`k = 1`, dono kram me digits, ek lambai ka aakhri token aur agli ka pehla (2, 3, 10 aur 16 digits par), dohraaye sawaal, sabse bada `k = 100000`, aur `40000` sawaal.

### Interview follow-ups

- "Do ki jagah teen digits." Har pop par teen bachche push karo, badhte digit kram me. Level ke size `3^L` ban jaate hain.
- "`k` `10^18` tak poochho." List bahut lambi hogi, to observations wala binary shortcut use karo: har sawaal ko sirf lagbhag 60 steps chahiye, aur jawab, lagbhag 60 digits lamba, string ki tarah print hota hai. Chhote `k` par us shortcut ko dhoondhne aur jaanchne ka sabse achcha tareeka ab bhi queue hai.
- "1 se `n` tak binary numbers print karo." Digits 0 aur 1 ke saath wahi queue, sirf `1` se shuru.
- "Sirf 3 se bhaag hone wale tokens." Queue rakho, par pop hua number tabhi likho jab wo shart poori kare; har number phir bhi push hota hai taaki uske bachche aayein.

**Seekh: queue cheezein level by level baantti hai. Yahan levels digits ki ginti hain, aur level ke andar push karne ka kram (chhota digit pehle) numbers ko sorted rakhta hai, to queue tokens ko bina kisi sort ke badhte kram me likh deti hai.**
