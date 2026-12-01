## Samasya

**`n` stops ek ring road par hain, jo `next[p]` se ek circular list ki tarah diye gaye hain. Ek express ride stop `a` se shuru hoti hai aur `t` halts karti hai, har halt pichhle se `s` stops aage. Har ride ke aakhri halt wale stop ka code print karo.**

```text
Input                    Output
5                        7
11 42 7 30 25            42
3 5 4 2 1                25
3
1 2 3
2 1 5
4 999999999 999999998
```

Ring `1 → 3 → 4 → 2 → 5 → 1` hai. Ride 1 stop 1 se `2 · 3 = 6` hops karti hai aur stop 3 par khatam hoti hai (code 7). Ride 2 5 hops karti hai, ek poora round, aur stop 2 par khatam hoti hai (code 42). Ride 3 lagbhag `10^18` hops karti hai, par sirf poore rounds ke baad bacha hissa maayne rakhta hai: wo stop 5 par khatam hoti hai (code 25).

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Yahan do sawaal sabse zaroori hain: "kya ring number ke kram me hai?" aur "ek ride kitni badi ho sakti hai?"

Chalo statement ko uske **key hisson** me todte hain:

- Stops **ek circle** banate hain, aur circle ka kram `next` deta hai, stop numbers **nahi**.
- Ek ride `s` stops wale `t` halts hai, to wo kul `s · t` stops chalti hai.
- `n` stops ke circle par `n` stops chalna tumhe **usi stop par wapas** laata hai.
- Hum aakhri stop ka **code** print karte hain, uska number nahi.
- Ek hi circle par `1.5 · 10^4` tak rides hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
vector<long long> findStops(int n, const vector<int>& code, const vector<int>& nxt,
                            const vector<array<long long, 3>>& queries) {
    // walk the circle once and remember the order
    // answer each ride with arithmetic
}
```

Har line abhi nahi pata. Par ye pata hai ki ise poora circle aur saari rides milti hain, aur ye har ride ka ek code lautata hai.

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Akela stop khud se juda hai, aur har ride wahin khatam hoti hai.
- Kya `next` hamesha saare stops se guzarne wala ek circle hai? **Haan**, statement iska vaada karta hai.
- Kya do stops ka code same ho sakta hai? **Nahi.** Saare codes alag hain.
- `s` aur `t` kitne bade hain? **Har ek 10^9 tak.**
- Kitni rides? **1.5 · 10^4 tak.**

### Ride ke baare me sawaal

- Kya ride start stop ko halt ginti hai? **Nahi.** Har halt pichhle halt ke `s` stops **baad** hai.
- Ek ride kul kitne stops chalti hai? **`s · t`**, `10^18` tak.
- Kya fark padta hai ki shuttle kis taraf ghoomta hai? **Haan.** Hamesha `next` ke saath.

### Output ke baare me sawaal

- Har ride ki ek line? **Haan**, rides ke kram me `q` lines.
- Code ya stop number? **Code**, `code[p]`.
- Kya jawab start stop ho sakta hai? **Haan**, jab bhi `s · t` `n` ka multiple ho.

> **Note:** "`s` aur `t` `int` me aa jaate hain, to `s * t` theek hai" yahi is samasya ka jaal hai. Har number aata hai; unka gunaa nahi aata. Hamesha us sabse badi value ke baare me poochho jo tumhara code **nikaalta** hai, sirf us sabse badi value ke baare me nahi jo wo padhta hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Hum pehle sample ka circle use karte hain, `1 → 3 → 4 → 2 → 5 → 1`.

```text
start 1, s = 2, t = 3:   1 -> 4 -> 5 -> 3          (halts at 4, 5, 3)
```

**Kyun ye example?** Ye dikhata hai ki `t` halts wali ride bas circle par `s · t = 6` single steps hai: `1, 3, 4, 2, 5, 1, 3`. 5 steps ke baad hum 1 par wapas hain, to 6 steps 1 step jaisa hi hai.

```text
start 2, s = 1, t = 5:   2 -> 5 -> 1 -> 3 -> 4 -> 2
```

**Kyun ye example?** Theek ek poora round. Ride wahin khatam hoti hai jahan shuru hui. Ye "`n` ka multiple" wala case hai: `5 mod 5 = 0`.

```text
start 3, s = 1, t = 1 on the circle 1 -> 3 -> 2 -> 1 (sample 2)
index order says: after 3 comes 1        (wrong)
next[] says:      after 3 comes 2        (right)
```

**Kyun ye example?** Ye sabse natural shortcut pakadta hai, "stops 1, 2, 3 ke kram me hain". Wo nahi hain. Circle links hai, numbers nahi.

Haath se chalane ke liye hum pehla sample lenge: isme bache hisse wali ride, poore rounds wali ride, aur aisi ride hai jiska `s · t` 32 bits se overflow karta hai.

Kuch observations:

- `n` stops ke circle par `m` stops chalna aur `m mod n` stops chalna ek hi jagah khatam hote hain.
- `(s · t) mod n` barabar hai `((s mod n) · (t mod n)) mod n` ke. Chhota karne ke baad dono factors `3 · 10^4` se chhote hain, to gunaa `9 · 10^8` se chhota hai: ye 32 bits me bhi aa jaata hai.
- Har ride **usi** circle par kaam karti hai. Circle ke baare me ek baar jo seekhte hain wo saari rides ke kaam aa sakta hai.
- Circle par ek stop ki jagah (stop 1 se gin kar 0, 1, 2, ...) "`m` steps chalo" ko "jagah me `m` jodo" bana deti hai.

### Brute force

Sabse seedha idea shuttle ko bilkul waise hi follow karna hai: `t` halts, har ek me `s` links.

```python
p = a
for _ in range(t):
    for _ in range(s):
        p = nxt[p]
```

Ye sahi hai, aur bekaar: ek ride `10^18` steps ho sakti hai. Pehla sudhaar circle wala observation hai: sirf `(s · t) mod n` links chalo.

```python
p = a
for _ in range((s * t) % n):
    p = nxt[p]
```

Ab ek ride zyada se zyada `n - 1` steps leti hai. Par `q` rides hain: kul `1.5 · 10^4 · 3 · 10^4 = 4.5 · 10^8` steps tak. Ye Python aur Java me bahut dheema hai, aur C++ me bhi risky, kyunki har step memory me ek random jagah koodta hai.

### Optimal

Saari rides ek hi circle use karti hain, to chalo **circle par ek baar chalte hain** aur uska kram likh lete hain. Stop 1 se shuru karo aur `next` follow karo. List circular hai, to rukne ke liye koi `null` nahi. Hum circular lists ka **rukne ka niyam** use karte hain: jab wahin wapas aa jaayein jahan se shuru kiya tha, ruk jao.

```python
order = []
p = 1
while True:
    pos[p] = len(order)
    order.append(p)
    p = nxt[p]
    if p == 1:
        break
```

Ye ek do-while hai: body pehle stop 1 ke liye chalti hai, aur check step ke baad aata hai. Saada `while p != 1` loop kuch karne se pehle hi ruk jaata, kyunki `p` 1 se shuru hota hai.

Ab `order` ek line me bichha hua circle hai, aur `pos[p]` us line me stop `p` ki jagah hai. `a` se `m` stops chalne wali ride yahan khatam hoti hai:

```text
order[(pos[a] + m) mod n]
```

jahan `m = ((s mod n) · (t mod n)) mod n`. Ab har ride O(1) hai.

Chalo pehla sample haath se chalate hain. Pehle walk:

```text
p    pos[p]   order so far        next[p]
1    0        [1]                 3
3    1        [1, 3]              4
4    2        [1, 3, 4]           2
2    3        [1, 3, 4, 2]        5
5    4        [1, 3, 4, 2, 5]     1   back at 1: stop
```

Paanch stops, paanch jagah, aur loop theek tab khatam hota hai jab link wapas stop 1 ki taraf point karta hai. Ab rides, stops 1 se 5 ke `codes` 11, 42, 7, 30, 25 ke saath:

```text
ride                      s mod 5  t mod 5  m   pos[a]  place  stop  code
a=1 s=2 t=3               2        3        1   0       1      3     7
a=2 s=1 t=5               1        0        0   3       3      2     42
a=4 s=999999999 t=999999998  4     3        2   2       4      5     25
```

Ride 3 ke liye `999999999 mod 5 = 4` aur `999999998 mod 5 = 3`, to `m = 12 mod 5 = 2`. Stop 4 jagah 2 par hai; jagah 4 stop 5 hai, code 25. Output `7, 42, 25` milta hai.

Chalo sample 2 bhi jaanchte hain, jahan circle `1 → 3 → 2 → 1` hai. Walk `order = [1, 3, 2]`, `pos[1] = 0`, `pos[3] = 1`, `pos[2] = 2` deti hai. Ride `3 1 1` 1 chalti hai: jagah `1 + 1 = 2`, stop 2, code 6. Ride `2 2 2` `4 mod 3 = 1` chalti hai: jagah `(2 + 1) mod 3 = 0`, stop 1, code 5. Output `6, 5` milta hai.

Ek galat mod jo dekhna chahiye: "`s` aur `t` `2^31` se chhote hain, to main inhe `int` me rakhunga, aur negative remainders ko `+ n` se theek karunga".

```java
int moves = ((s * t) % n + n) % n;
```

Java me `int` me `999999999 * 999999998` ghoom kar `-2^31` aur `2^31 - 1` ke beech kisi number par pahunch jaata hai. Uska remainder ek **alag** number ka remainder hai. Ye rahe asli numbers. Sahi gunaa `999999997000000002` hai, aur modulo 5 uska remainder 2 hai. 32-bit gunaa ghoom kar `-191651326` banta hai; Java ka `%` `-1` deta hai, aur `+ n` sudhaar use 4 bana deta hai. To galat code 2 ki jagah 4 jagah chalta hai: jagah 2 se wo jagah `(2 + 4) mod 5 = 1` par pahunchta hai, jo stop 3 hai, aur 25 ki jagah code 7 print karta hai. `+ n` trick number ko sahi jaisa dikhata hai, to crash nahi hota, bas galat stop milta hai. **Seekh: pehle chhota karo (`s % n`, `t % n`), ya 64 bits me guna karo; kabhi gunaa ko ghoomne mat do aur phir use theek karne ki koshish mat karo.**

Doosra galat mod: walk chhod kar index ka kram use karna, `stop = (a - 1 + m) mod n + 1`. Ye tab pass hota hai jab circle sanyog se `1 → 2 → ... → n → 1` ho, aur lagbhag har doosre circle par fail hota hai, dono samples samet.

### Chhota karna kyun theek hai

Step `(s · t) mod n = ((s mod n) · (t mod n)) mod n` ka ek line ka proof dena chahiye, kyunki poora hal isi par tika hai. `s = n · x + s'` aur `t = n · y + t'` likho, jahan `s'` aur `t'` remainders hain. Tab

`s · t = n · (n · x · y + x · t' + y · s') + s' · t'`.

Pehla hissa `n` ka multiple hai, to wo remainder nahi badalta. Jo bachta hai wo `s' · t'` hai, aur modulo `n` uska remainder jawab hai. Yahi tark dikhata hai ki start jagah, `pos[a]`, chhota karne se pehle ya baad me jodi ja sakti hai: `(pos[a] + m) mod n` hi chahiye.

Hume is kram ki parwaah kyun hai? Kyunki ye har number ko chhota rakhta hai. `s'` aur `t'` `n ≤ 3 · 10^4` se chhote hain, to `s' · t'` `9 · 10^8` se chhota hai. Beech ki koi value kabhi `2^31` ke paas nahi jaati. Python me ye maayne nahi rakhta (uske integers kabhi overflow nahi hote), par har language me wahi formula likhna code ko imaandaar rakhta hai.

### "Dheema" kitna dheema hai?

Teeno ideas par numbers lagana madad karta hai, kyunki unme bahut bade guna ka fark hai:

- Har hop follow karo: **ek** ride ke liye `10^18` steps tak. `10^9` steps per second par bhi ye lagbhag 30 saal hai.
- Har ride me `(s · t) mod n` steps chalo: har ride zyada se zyada `3 · 10^4` steps, saari rides ke liye `4.5 · 10^8`. C++ me ye shayad lagbhag ek second me khatam ho; Python me minutes lagte hain.
- Circle par ek baar chalo, phir koodo: walk ke `3 · 10^4` steps aur har ride ke kuch operations. Asli kaam ek millisecond se bhi kaafi kam.

Beech wala idea wo hai jo ek dhyaan se kaam karne wala learner aksar pehle likhta hai, aur wo sahi hai. Tests aise bane hain ki wo chhote groups pass karta hai aur dheemi languages me bade groups par bahut dheema padta hai. Sudhaar ek smart walk nahi, balki har ride me **bilkul walk nahi** hai.

### Yahan rukne ka niyam kyun kaam karta hai

Statement vaada karta hai ki stop 1 se `next` follow karna har stop par ek baar jaata hai aur 1 par wapas aata hai. To walk theek `n` steps chalti hai, aur jis pal `p` phir 1 banta hai, har stop ko apni jagah mil chuki hoti hai. Agar input me aisa circle ho sakta jo stop 1 se na guzre (ek "rho" shape, loop me jaati ek poonch), to ye loop hamesha chalta rehta; isiliye validator vaade ko jaanchta hai. Apne code me, jab pakka na ho, ek counter jodo aur `n` steps ke baad ruk jao.

> **Note:** Niyam "jab start par wapas aao to ruko" ke liye start ka circle **par** hona zaroori hai. Stop 1 hai, kyunki har stop hai.

### Singly ya doubly?

Ye chapter doubly aur circular lists ke baare me hai, aur ye ring circular hai par sirf singly linked: har stop apne **baad** wala stop jaanta hai, pehle wala nahi. Itna kaafi hai, kyunki shuttle sirf aage jaata hai. Walk ko har step ka ek link chahiye. Agar samasya me peeche jaane wali rides bhi hoti, to hume `prev` array bhi nahi chahiye hota: likha hua `order` jagah me se ghata kar peeche jaane deta hai. Ye pattern yaad rakhne layak hai. **Jab tum circle ko array me bichha dete ho, to array dono arrows ka kaam kar sakta hai**, `next` `+ 1` ki tarah aur `prev` `- 1` ki tarah, dono modulo `n`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya walk ek do-while hai, taaki check se pehle stop 1 likh liya jaaye? Haan.
- Kya hum `next[p]` follow karte hain, kabhi `p + 1` nahi? Haan.
- Kya hum guna karne se **pehle** `s` aur `t` ko modulo `n` chhota karte hain? Haan. C, C++ aur Java me hum unhe 64-bit types me bhi rakhte hain, kyunki wo `10^9` ki tarah padhe jaate hain.
- Kya hum aakhri jagah ka modulo `n` lete hain? Haan: `pos[a] + m` `2n - 2` tak ho sakta hai.
- Kya hum stop ka **code** print karte hain, uska number nahi? Haan.
- Kya `n = 1` chalta hai? Walk stop 1 likhti hai aur ruk jaati hai; har `m` 0 hai; jawab `code[1]` hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko step by step dekhte hain: walk circle ko ek baar likhti hai, aur phir har ride likhe hue kram me ek chhalaang hai.

[[visual:shuttle-dry-run]]

### Time complexity kya hai?

Walk har stop par ek baar jaati hai: `O(n)`. Har ride kuch `%` operations aur ek array read hai: `O(1)`. Time complexity `O(n + q)` hai, lagbhag `4.5 · 10^4` saade steps, jabki har ride me walk wale brute force me `4.5 · 10^8` tak.

### Space complexity kya hai?

`n` size ke do arrays, `order` aur `pos`: `O(n)`.

### Dilchasp observations

- Ye list ko array se badalne ka classic sauda hai: list chalne aur badalne ke liye achhi hai; array koodne ke liye. Jab circle kabhi nahi badalta, ek walk use array bana deti hai, aur phir har chhalaang O(1) hai.
- Disha maayne rakhti hai. Agar shuttle doosri taraf jaata, to hum `(pos[a] - m) mod n` use karte, aur C++ aur Java me negative remainder ko `+ n` chahiye (yahan wo sudhaar sahi hai, kyunki number overflow nahi hua).
- Hum walk kisi bhi stop se shuru kar sakte the, sirf stop 1 se nahi; jagahein khisak jaatin, par fark, jo hi hum use karte hain, wahi rehte.

### Aam galtiyan

- Bahut si rides hon tab bhi har ride me saare `s · t` steps, ya `(s · t) mod n` steps bhi, chalna.
- `s · t` ko 32 bits me guna karna: ye `10^18` se bahut pehle overflow karta hai.
- `next` ki jagah index ka kram `1, 2, ..., n` use karna.
- Walk ko `p = 1` se shuru karke `while (p != 1)` likhna: loop ki body kabhi nahi chalti.
- Code ki jagah stop number print karna.
- `pos[a] + m` par aakhri `mod n` bhoolna: jagah `n - 1` ke paar ja kar array ke bahar padh sakti hai.

### Edge cases jo hamare tests jaanchte hain

`n = 1`, `n = 2`, `10^9` par `s` aur `t`, poore rounds wali rides, index ke kram me aur ulte index ke kram me circle, `2^31` aur `2^32` se thode upar ke gunaa, jawab ke roop me sabse bada aur sabse chhota code, aur `3 · 10^4` stops ke circle par `1.5 · 10^4` rides.

### Interview follow-ups

- "Ab rides ke beech stops band (hataaye) ho sakte hain." Hatane ke baad array sahi nahi rehta. Kam hatane hon to use dobara bana sakte ho; bahut hon to aisa structure chahiye jo "k-th zinda element" de, jaise jagahon par ek Fenwick tree. Akeli circular list O(1) me hatati hai par O(n) me koodti hai.
- "Ride ka har halt print karo, sirf aakhri nahi." Ye har ride ki `t` lines hain, to `t` chhota hona chahiye; har halt `order[(pos[a] + i · s) mod n]` hai.
- "Itwaar ko shuttle doosri taraf chalta hai." `(pos[a] - m + n) mod n` use karo, ya `next` se ek pass me bana `prev` array chalo.
- "Saari rides me kaun sa stop sabse zyada baar aata hai?" Jawabon ko jagah se indexed `n` size ke array me gino; aakhir me ek pass sabse badi ginti deta hai. Ab bhi `O(n + q)`.

**Reflection: circular list ka koi ant nahi jahan ruka jaaye, to hum start par rukte hain; aur jab koi structure badalna band kar de, to use ek baar chal kar array banana har lambi walk ko ek index bana deta hai.**
