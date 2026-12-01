## Samasya

**Ek row me `n` kanchon ke dher hain. 2 players, A aur B, baari-baari chalte hain, pehle A. Har turn par player sabse bada dher chunta hai (tie ho to sabse bade dheron me se sabse baayan), aur uska aadha, upar round karke, utha leta hai. Saare dher khaali hone tak turns ki ginti print karo, aur har dher ke liye us player ka letter jisne uska aakhri kancha uthaya.**

```
Input:
4
1 6 1 3

Output:
7
BABA
```

Turn 1: A 6 wale dher se 3 uthata hai, usme 3 bachte hain. Turn 2: dher `1 3 1 3` hain, 3 ke 2 dher tie karte hain, to B sabse baayen wale se uthata hai: 2 kanche, 1 bachta hai. Turn 3: A dher 4 se 2 uthata hai. Ab har dher me 1 kancha hai, aur turns 4, 5, 6 aur 7 dher 1, 2, 3 aur 4 ko isi kram me khaali karte hain: B, A, B, A.

## Samasya samjho

**Statement padhna.** Ye simulation ka sawaal hai. Koi chaalaaki se nahi khelta: dono cousins 1 fixed rule follow karte hain, to dher likhte hi poora game tay ho jaata hai. Hamara kaam ye dhoondhna hai ki wo rule kya banata hai. Limits dilchasp hissa hain: `n` 5·10^4 tak aur ek dher 10^18 tak.

Kahani: Aarav aur Bela Udaipur me baramde par kanchon ke dheron se khelte hain. Kahani ke bina: numbers ki ek list; har step maximum chunta hai (tie par sabse baayan) aur use uske aadhe, neeche round karke, se badal deta hai, kyunki aadha upar round karke uthane se aadha neeche round karke bachta hai.

**Statement se checklist.** Speed ke baare me sochne se pehle, rules ko numbered steps me likho. Ye list wahi hai jo code ko karna hai, aur baad me isi se hum apna code jaanchte hain.

1. Dher ek row me khade hain, 1 se `n` tak numbered. Dher `i` me shuru me `a_i ≥ 1` kanche hain.
2. A turns 1, 3, 5, ... par chalta hai; B turns 2, 4, 6, ... par.
3. Ek turn par sabse bada dher dhoondho. Agar kai dheron ka size sabse bada hai, to unme se sabse baayan chuno.
4. Usme se `⌈x / 2⌉` kanche uthao, jahan `x` uska size hai. Dher me `x − ⌈x / 2⌉ = ⌊x / 2⌋` bachte hain.
5. Jo dher 0 par pahunche wo khaali hai. Jis player ne use 0 kiya, usne uska aakhri kancha uthaya.
6. Jab saare dher khaali hon, ruk jao. Turns ki ginti print karo, phir har dher ka 1 letter.

Har step me ek jaal chhupa hai. Step 3 me tie rule hai. Step 4 me rounding. Step 6 output ki 2 lines maangta hai, 1 nahi.

**"Aadha upar round karke" kya karta hai?** 5 ka dher: 3 uthao, 2 bacho. 2 ka dher: 1 uthao, 1 bacha. 1 ka dher: 1 uthao, 0 bacha. To 1 ka dher hamesha 1 turn me khaali hota hai, aur game hamesha khatam hota hai.

> **Note:** Rounding ke shabd jaldi me chhoot jaate hain. 5 ka "aadha upar round" 3 hai, "aadha neeche round" 2. C++ aur Java me positive `x` ke liye `x / 2` neeche round karta hai, aur `(x + 1) / 2` upar. Code se pehle `x = 5` ke liye dono kaagaz par likho.

**State.** Agar hum game ko shabdash khelte, to ye rakhte:

- dheron ke size ka array `a[0..n-1]`;
- turn counter `turn`, jiski parity batati hai ki kiski chaal hai;
- har dher ke liye us player ka letter jisne use khaali kiya.

Bas itni hi state hai. Koi chhupi jaankari nahi, koi choice nahi.

Hal ka dhaancha:

```
read n and the piles -> count the turns -> decide who empties each pile -> print 2 lines
```

## Hal tak pahuncho

**Example 1:** `5 2 5` → 8 turns, `BAB`.

**Kyun ye example?** Ye rounding aur tie rule dono ek saath dikhata hai. Turn 1: dher 1 aur 3 dono me 5 hain, to A dher 1 se 3 uthata hai, usme 2 bachte hain. Turn 2: ab dher 3 akela 5 hai, B 3 uthata hai, 2 bachte hain. Ab dher `2 2 2` hain. Turns 3, 4, 5 dher 1, 2, 3 me se har ek ko 1 tak laate hain. Phir `1 1 1`: turns 6, 7, 8 dher 1, 2, 3 khaali karte hain. Turn 6 B ka hai, turn 7 A ka, turn 8 B ka. Jawab: 8 aur `BAB`.

**Example 2:** `1 6 1 3` → 7 turns, `BABA` (upar wala sample).

**Kyun ye example?** Position 1 par 1 ka dher row me pehla hai, par turn 4 tak use koi nahi chhoota. Jab tak bada dher maujood hai, chhote dher intezaar karte hain. Poore sawaal ki chaabi yahi hai.

**Example 3:** `1000000000000000000 1` → 61 turns, `BA`.

**Kyun ye example?** Ye bahut bada hai. Phir bhi bada dher tezi se chhota hota hai: 10^18, 5·10^17, 2.5·10^17, ... Har turn use aadha karta hai. 59 turns ke baad wo 1 par aa jaata hai, aur bagal ka 1 wala dher itni der intezaar karta raha. Turn 60 (B) dher 1 khaali karta hai, turn 61 (A) dher 2. Aur, 10^18 32-bit `int` me nahi aata.

### Brute force

Checklist jo kehti hai wahi karo, turn dar turn:

```
turn = 0
loop:
    best = 0
    for i = 1 .. n-1:
        if a[i] > a[best]: best = i      // strict >, so the leftmost wins a tie
    if a[best] == 0: stop
    turn = turn + 1
    a[best] = a[best] - (a[best] + 1) / 2
    if a[best] == 0: who[best] = (turn odd) ? 'A' : 'B'
```

Ye sahi hai, aur game ko pehli baar samajhne ka yahi tareeka hona chahiye. Scan me strict `>` hi tie rule hai: baad wala dher `best` ko tabhi badalta hai jab wo sach me bada ho, to tie par pehle wala dher bana rehta hai.

Kitne turns hote hain? `x` kanchon ka dher apne har turn par `⌊x / 2⌋` ban jaata hai. 10^18 ko 0 tak pahunchne me 60 turns lagte hain. To kul `60 · n` = 3·10^6 turns tak ho sakte hain, aur har turn saare `n` dher scan karta hai. Ye `60 · n · n` = 1.5·10^11 steps tak hai. Bahut zyaada dheema. Humne 10^18 ke 5·10^4 dheron par ek C++ version naapa: 10 seconds ke baad humne use rok diya.

### Optimal

Jab simulation bahut lamba ho, dekho ki wo thok me kya karta hai. 2 sawaal bache hain: kitne turns, aur khaali karne wale turns ka kram.

**Fact 1: `x` kanchon ka dher theek utne turns chalta hai jitne `x` ke binary digits hain.** Us dher par har turn `x` ko `⌊x / 2⌋` se badalta hai. Binary me `⌊x / 2⌋` matlab `x` ka aakhri digit hata do. To dher har binary digit par ek baar chhua jaata hai, jab tak kuch na bache. Jaise 5 binary me `101` hai: 5 → 2 → 1 → 0, 3 turns. 6 `110` hai: 6 → 3 → 1 → 0, 3 turns. 1 `1` hai: 1 turn. 10^18 ke 60 binary digits hain: 60 turns.

Dher kis kram me chhue jaate hain, isse har dher ki zaroori turns nahi badalti. To turns ki kul ginti hai:

```
total = turns(a_1) + turns(a_2) + ... + turns(a_n)
```

`turns(x)` ek chhote helper se nikal sakte hain jo aadha karta rehta hai aur ginta hai. Ye har dher par zyaada se zyaada 60 baar chalta hai, to poora sum zyaada se zyaada `60 · n` = 3·10^6 steps leta hai. Yaani hum ab bhi simulate karte hain, par har dher ko akele, baaki ko scan kiye bina.

**Fact 2: jab tak kisi dher me 2 ya zyaada kanche hain, koi dher khaali nahi hota.** Dher sirf us turn par khaali hota hai jab usme theek 1 kancha ho. Par rule hamesha sabse bada dher chunta hai. Agar kisi dher me 2 ya zyaada hain, to sabse bade dher me 2 ya zyaada hain, to rule 1 wala dher nahi chunta. Isliye saare khaali karne wale turns bilkul aakhir me aate hain.

**Fact 3: us aakhir me har dher me theek 1 kancha hota hai, aur wo baayen se daayen khaali hote hain.** Aakhri phase se pehle koi dher khaali nahi hua (Fact 2), aur har dher 1 tak aadha hota raha. To jab sabse bada dher 1 hai, saare `n` dheron me 1 hai. Ab har turn 1 wale dheron ka tie hai, aur sabse baayan liya jaata hai. Pehle dher 1, phir dher 2, aur aise hi aage.

Aakhri phase me theek `n` turns hain, to wo turn `total − n` ke baad shuru hota hai. Dher `i` (1 se ginkar) is turn par khaali hota hai:

```
turn_i = total - n + i
```

Agar `turn_i` odd hai, to A ne dher `i` khaali kiya; even hai to B ne.

Example 1 par jaancho: turns 3 + 2 + 3 = 8 hain. `total − n` = 5. Dher 1: turn 6, B. Dher 2: turn 7, A. Dher 3: turn 8, B. `BAB`, jaisa humne haath se khela.

Example 2 par jaancho: turns 1 + 3 + 1 + 2 = 7 hain, `total − n` = 3, to dher 1 se 4 turns 4, 5, 6, 7 par khaali hote hain: `BABA`. Sahi.

Ek achcha natija: letters hamesha baari-baari badalte hain, kyunki khaali karne wale turns lagaataar hain. Sirf pehla letter dheron par nirbhar hai. Apne output par ye jaanchna achchi aadat hai.

> **Note:** "Formula dhoondho" ka matlab "simulation chhod do" nahi tha. Humne ek baar me 1 dher simulate kiya (har ek par zyaada se zyaada 60 steps), aur kram rules se nikaala. Jab shabdash simulation bahut lamba ho, to yahi aam raasta hai: dhoondho ki kaunsa hissa pattern me dohraata hai, aur us hisse ko khelne ki jagah gino.

**Galat mod 1: heap se tie rule.** Brute force ko tez karne ka ek natural tareeka pairs `(size, index)` ka max-heap hai: top nikalo, aadha karo, waapas daalo. Ye kaafi tez hai. **Lekin ye galat jawab deta hai!** Barabar sizes par C++ `priority_queue<pair<long long, int>>` **bade** index ko top par rakhta hai, to wo sabse daayan dher leta hai, baayan nahi. Laaparwaah comparator ke saath Java ka `PriorityQueue` bhi yahi karta hai. Example 2 par 1 ke 4 dher turns 4 se 7 par daayen se baayen khaali hote hain, aur ye `BABA` ki jagah `ABAB` print karta hai. Dhyaan do: turns ki ginti ab bhi sahi hai, aur jab `n` odd hai to ulte letters waise hi dikhte hain (`BAB` ulta `BAB` hai). Sirf even `n` ise pakadta hai. Heap use karo to `(size, −index)` rakho ya aisa comparator likho jo chhota index pasand kare.

**Galat mod 2: rounding.** Agar tum `⌈x / 2⌉` ki jagah `⌊x / 2⌋` uthao, to 1 ka dher kabhi chhota nahi hoga, to tum "kam se kam 1" jodte ho. Ab game alag hai: 5 ka dher 5 → 3 → 2 → 1 → 0 jaata hai, 3 ki jagah 4 turns. Example 1 par ye 8 ki jagah 10 turns print karta hai.

**Galat mod 3: shabdash simulation rakhna.** Ye har chhota test paas karta hai. 10^18 ke 5·10^4 dheron par ye kabhi time me khatam nahi hota.

**Ek aur sahi tareeka.** Sahi tie rule (chhota index pehle) wala heap har turn O(log `n`) me simulate karta hai: 3·10^6 turns tak, jo C++ aur Java me tez hai. Formula jaanchne ka ye achcha tareeka hai. Formula zyaada simple hai aur usme tie ka bug banne ki jagah hi nahi.

**C++.** Dheron ko `long long` me padho; 10^18 `int` se bahut aage hai. Hamara helper ek lambda hai:

```
auto turnsFor = [](long long x) { int t = 0; while (x > 0) { x /= 2; t++; } return t; };
```

`__lg(x) + 1` ya `64 - __builtin_clzll(x)` wahi number dete hain, par loop par bharosa karna aasaan hai. `total` ko `long long` me rakho, letters ek `string` me banao, aur ek baar print karo.

**Java.** `Long.parseLong` se padho; `Integer.parseInt` 10^18 par exception phenkta hai. `main` ke bagal me `static int turnsFor(long x)` likho. `64 - Long.numberOfLeadingZeros(x)` iska 1-line version hai. Letters ek `char[]` me rakho aur 1 `StringBuilder` se print karo.

**Python aur JavaScript.** Python integers ki koi seema nahi, aur `x.bit_length()` theek binary digits ki ginti hai. JavaScript me 10^18 2^53 se aage hai, to `Number` digits kho deta hai; har dher `BigInt` se padho aur `x.toString(2)` ki length lo.

**Corner cases.**

- `n = 1`: akela dher aakhri turn par khaali hota hai. 1 kancha: 1 turn, `A`. 2 kanche: 2 turns, `B`.
- Saare dher barabar: har turn tie hai, har baar baayan rule faisla karta hai.
- Saare dher 1: `total = n`, aakhri phase hi poora game hai, letters `ABAB...` hain.
- 2 ki powers: 4 binary me `100` hai, 3 turns; 3 `11` hai, 2 turns. 1 aur kancha ek turn badha sakta hai.
- 10^18 ke dher ko har jagah 64-bit integers chahiye.

## Code likho

Type karne se pehle checklist se milao:

- Kya har dher 64-bit number me padha gaya?
- Kya helper 0 tak aadha karna ginta hai (1 tak nahi)?
- Kya aakhri phase ki shuruaat `total − n` hai, aur kya `total − n + i` me dher `i` 1 se gina gaya?
- Kya "odd turn" A hai? Turn 1 A ka hai.

[[code-tabs]]

Saare 5 versions wahi 2 passes karte hain. Pehla pass saare dheron par `turnsFor(a_i)` jodta hai. Doosra pass dher `i` ko turn `total − n + i` deta hai aur odd turn par `A`, even par `B` likhta hai. Phir total aur letters print hote hain, har ek apni line par.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: `1 6 1 3`.

[[visual:stones-dry-run]]

Pehla pass 1, 3, 1 aur 2 turns paata hai, to `total` = 7. Doosra pass aakhri phase turn 3 ke baad shuru karta hai. Dher 1 turn 4 par khaali hota hai (B), dher 2 turn 5 par (A), dher 3 turn 6 par (B) aur dher 4 turn 7 par (A). Program 7 aur `BABA` print karta hai.

Corner cases haath se:

- `1`: 1 turn, aakhri phase turn 0 ke baad shuru, dher 1 turn 1 par: `A`.
- `2`: 2 turns, dher 1 turn 2 par: `B`.
- `7 7 7 7`: har ek 3 turns, kul 12, dher turns 9 se 12 par khaali: `ABAB`.
- `1 1`: 2 turns, `AB`.

Phir shabdash simulation ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests sirf kuch alag sizes use karte hain, to tie baar-baar hote hain. Hamara solution saare 300 par mila. Daayen tie wala heap unme se 119 par alag nikla (theek wahi jahan letters palatte hain), aur neeche round wala version 288 par.

> **Note:** Jab rule me tie-break ho, to tumhare random tests ko jaan-boojh kar tie banane chahiye. Sizes ek chhote pool se chuno. 10^18 tak ke uniform random numbers lagbhag kabhi tie nahi karte, aur tie ka bug un sab ko paas kar jaata hai.

**Time complexity:** O(`n · log(max a)`), har dher par zyaada se zyaada 60 halvings, lagbhag 3·10^6 steps.

**Space complexity:** O(`n`) dheron aur letters ke liye.

Dilchasp baatein:

- **Rule kram tay karta hai.** "Hamesha sabse bada" ka matlab chhote dher tab tak rukte hain jab tak har dher 1 par na aa jaaye.
- **Aadha karna binary digits ginna hai.** `x → ⌊x / 2⌋` 1 binary digit hataata hai, to 10^18 se 60 steps me 0.
- **Letters baari-baari badalte hain.** Khaali karne wale turns lagaataar hain, to sirf pehla letter jaankari rakhta hai.

Humne kaise test kiya:

- Shabdash simulation ne bahut saare tie wale chhote inputs jaanche.
- Tie ke saath even `n` daayen tie rule ko pakadta hai.
- 3, 5 aur 7 jaise dher rounding ko pakadte hain.
- 10^18 ke 5·10^4 dher turn-dar-turn scan aur kisi bhi `int` reading ko pakadte hain.

Aam galtiyan:

- Tie par sabse daayan dher lena.
- Aadha neeche round karna.
- 10^18 ko `int` me padhna (Java exception phenkta hai, C++ chupchaap kachra rakhta hai).
- Har turn par saare dher scan karna.
- Turn ginti 0 se shuru karke bina jaanche turn 0 ko "A ka turn" kehna.

Is chapter ke related problems: `ration-queue-rounds` (rounds jo sabko milne tak dohraate hain) aur `state-cycle-shortcut` (jab lamba simulation chhota kiya ja sake).

Interview follow-ups:

- **Agar player `⌈x / 3⌉` uthata to?** Dher me `x − ⌈x / 3⌉` bachta hai, jo `x ≥ 2` ke liye ab bhi kam se kam `x / 2` hai, to dher lagbhag `x` ke base 1.5 `log` jitne turns chalta hai. Unhe usi helper se gino. Fact 2 ab bhi sahi hai, kyunki 1 ka dher ab bhi 1 baar me khaali hota hai aur rule ab bhi bade dher pasand karta hai.
- **Agar tie sabse daayen dher ko jaata to?** Tab dher `i` turn `total − n + (n − i + 1)` par khaali hota hai: letters wahi string ulti.
- **A kul kitne kanche ikattha karta hai?** Har turn chune gaye size kabhi badhte nahi, to turns saare dher-states bade se chhote sorted hain. Us sorted list ki har odd position lo aur `⌈s / 2⌉` jodo. `n` 5·10^4 tak ho to sum 2^63 se aage jaata hai, to jawab ko 128-bit integers ya `BigInteger` chahiye.

**Revision card:** `x` ka dher utne turns chalta hai jitne `x` ke binary digits. Koi dher khaali hone se pehle saare 1 tak chhote hote hain, phir 1s baayen se daayen jaate hain: dher `i` turn `total − n + i` par khaali, odd matlab A. Jaal: daayan tie (pairs ka max-heap), neeche round karna, 10^18 ke liye `int`, har turn scan.

**Checklist likho, ek baar me 1 dher simulate karo, aur har turn khelne ki jagah rules se kram nikaalo.**
