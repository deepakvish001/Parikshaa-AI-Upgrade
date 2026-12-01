## Samasya

**10^18 tak ke `q` numbers `x` diye hain. "Number ko uske digits ke sum se badlo" tab tak dohrao jab tak 1 digit na bache. Har number ke liye print karo ki kitne badlaav lage aur kaunsa digit bacha.**

```
Input:
5
7
38
999
0
10

Output:
0 7
2 2
2 9
0 0
1 1
```

7 aur 0 me pehle se 1 digit hai, to unhe 0 steps lagte hain. 38 ban jaata hai 3 + 8 = 11, aur 11 ban jaata hai 1 + 1 = 2: 2 steps. 999 ban jaata hai 27, aur 27 ban jaata hai 9: 2 steps. 10, 1 step me 1 ban jaata hai.

## Samasya samjho

Ye problem hum is chapter ke 4 steps se solve karte hain: samjho, plan banao, code likho, jaancho. Step 1 samajhna hai. Abhi code nahi. Kaam ko dobara kehte hain, har limit padhte hain, aur poochte hain ki ajeeb cases me output kaisa dikhta hai.

**Apne shabdon me kaho.** `x` se shuru karo. Jab tak number me 2 ya zyaada digits hain, use uske digit sum se badlo aur counter me 1 jodo. Loop khatam hone par counter aur number print karo.

"Jab tak" shabd par dhyaan do. Check har step se **pehle** aata hai, baad me nahi. Yahi 7 ka jawab tay karta hai: check "kya 7 me 2 ya zyaada digits hain?" turant fail hota hai, to counter 0 rehta hai. Statement yahi baat seedhe shabdon me kehta hai: "Jaise hi slate par 1 digit dikhta hai, wo ruk jaata hai". Jo slate 1 digit se shuru hoti hai use koi kaam nahi chahiye.

> **Note:** Achha restatement pseudocode ke kareeb hota hai. "Jab tak 2 ya zyaada digits hain, badlo" pehle hi batata hai ki `while` loop use karo, `do-while` loop nahi. Step 2 me dekhenge ki ye kyun maayne rakhta hai.

### Input ke sawaal

- Kitne numbers? **`1 ≤ q ≤ 50000`.** Har ek alag se solve hota hai.
- `x` kitna bada? **`0 ≤ x ≤ 10^18`.** Ye `int` range se aage hai, jiski sabse badi value 2147483647 hai. C++ me `long long` chahiye, Java me `long`. Dono lagbhag 9.22·10^18 tak ki values rakhte hain, to 10^18 fit hota hai. JavaScript me 10^18, 2^53 se aage hai, jo sabse bada poora number hai jise plain `number` exact rakhta hai, to wahan bhi dhyaan rakhna hai.
- Kya `x` 0 ho sakta hai? **Haan.** 0 me 1 digit hai, to use 0 steps lagte hain aur jawab `0 0` hai.

### Output ke sawaal

- Har line par kya hai? **2 numbers:** steps ki ginti aur aakhri digit.
- Kya aakhri digit 0 ho sakta hai? **Sirf `x = 0` ke liye.** Positive number ka digit sum kam se kam 1 hota hai, to wo kabhi 0 nahi banta. Step 2 me isse mazboot baat prove karenge.

Ab kaam pata hai. Chalo plan banate hain.

## Hal tak pahuncho

Step 2 plan hai: haath se examples, edge cases, brute force, aur phir observations.

**Example 1:** `38` → 11 → 2. Jawab `2 2` hai.

**Kyun ye example?** Ye dikhata hai ki 1 step hamesha kaafi nahi hai. Pehle step ke baad slate par abhi bhi 2 digits hain, to loop ko phir chalna padta hai.

**Example 2:** `999` → 27 → 9. Jawab `2 9` hai.

**Kyun ye example?** Aakhri digit 9 hai. Bahut log digit sums ke liye "9 wali trick" yaad rakhte hain, aur us trick ka laaparwaah version yahan 0 deta hai. Ye example use pakad lega.

**Example 3:** `7` → kuch nahi karna. Jawab `0 7` hai. Aur `0` → `0 0`.

**Kyun ye example?** Ye wo numbers hain jahan loop bilkul nahi chalna chahiye. Jo loop hamesha kam se kam 1 step karta hai wo `1 7` print karta hai, jo galat hai.

**Example 4:** `1999999999999` (ek 1 aur phir 12 nines) → 109 → 10 → 1. Jawab `3 1` hai.

**Kyun ye example?** Ise 3 steps chahiye. Jaldi hi prove karenge ki 10^18 tak ke kisi bhi number ko zyaada se zyaada 3 chahiye, aur ye number sach me teeno 3 maangta hai.

**Limits se edge cases:**

- `x = 0` aur `x = 1` se `9`: 0 steps.
- `x = 10^18`: sabse bada input, digit sum 1, to `1 1`.
- `x = 2147483648`: `int` range se bas aage.
- 9 ke multiples, jaise 9, 18, 81, 999: aakhri digit 9 hona chahiye.
- 18 nines, `999999999999999999`: sabse bada digit sum, 162.

### Brute force

Brute force wahi karta hai jo statement kehta hai. Python me number ko text ki tarah rakhna sabse aasaan hai:

```
s = x written as text
steps = 0
while length of s > 1:
    s = text of (sum of the digits of s)
    steps = steps + 1
print steps, s
```

Ye saaf taur par sahi hai, kyunki ye code me likha hua statement hai. Par kya ye tez hai? Ye ek sawaal par depend karta hai jiska jawab abhi nahi diya: **loop kitni baar chal sakta hai?** Agar kisi number ko hazaar steps lag sakte, to 50000 numbers dheeme hote. To plan ko ek observation chahiye.

### Optimal

**Observation 1: zyaada se zyaada 3 steps hain.** Chalo har step ko bound karte hain.

- `x ≤ 10^18` me zyaada se zyaada 19 digits hain, aur allowed 19-digit number sirf 10^18 khud hai, jiska digit sum 1 hai. Baaki har `x` me zyaada se zyaada 18 digits hain, har ek zyaada se zyaada 9. To step 1 ke baad number zyaada se zyaada 9 · 18 = 162 hai.
- 10 se 162 tak ke number ka digit sum zyaada se zyaada 18 hai. Sabse bada 99 hai, 9 + 9 = 18 ke saath. (159 deta hai 15, aur 162 sirf 9.) To step 2 ke baad number zyaada se zyaada 18 hai.
- 10 se 18 tak ke number ka digit sum 1 se 9 tak hai. To step 3 ke baad pakka 1 digit bachta hai.

**Kaunse numbers ko sach me 3 steps chahiye?** Bound tabhi kaam ka hai jab ye bhi pata ho ki wo pahuncha jaata hai, taaki hamare tests use cover kar sakein. Number ko 3 steps tab chahiye jab uska pehla digit sum 100 ya zyaada ho aur uska digit sum 10 ya zyaada ho. Aisa sabse chhota pehla sum 109 hai, kyunki 109 deta hai 1 + 0 + 9 = 10, aur 10 me abhi bhi 2 digits hain. 109 ka digit sum paane ke liye kam se kam 13 digits chahiye, kyunki 12 nines sirf 108 banate hain. Isiliye Example 4 me 13 digits hain: ek 1 aur 12 nines. 3 steps tak le jaane wale doosre pehle sums 118, 119, 127, 128 aur aise hi 159 tak hain. Hamare generator me ek mode hai jo theek in pehle sums wale numbers banata hai, taaki tests 3 steps tak pahunchne ke liye kismat par depend na karein.

To loop zyaada se zyaada 3 baar chalta hai, aur har baar zyaada se zyaada 19 digits padhta hai. 50000 numbers ke liye ye kuch million chhote operations hain. **Brute force pehle se tez hai.** Theek karne layak bas `x` ka type aur loop ka aakaar hai.

> **Note:** Step 2 ka ye ek aam nateeja hai. Kabhi observation naya algorithm nahi deta; wo prove karta hai ki simple wala kaafi achha hai. "Zyaada se zyaada 3 steps" jaisa chhota bound prove karna utna hi keemti hai jitna formula dhoondhna.

**Observation 2: aakhri digit x mod 9 se aata hai.** School ki ek baat: ek number aur uska digit sum 9 se divide karne par same remainder chhodte hain. Kyun? `x` ko right se digits `d0, d1, d2, ...` ke saath likho: `x = d0 + 10·d1 + 100·d2 + ...`. 10 ki har power 9 ke ek multiple se 1 zyaada hai: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1. To `x = (d0 + d1 + d2 + ...) + (a multiple of 9)`. Digit sum aur `x` me 9 ke multiple ka farak hai.

To har step mod 9 wala remainder bachaye rakhta hai. Aakhri digit ek akela digit hai jiska remainder `x` jaisa hai:

- Agar `x = 0`, to aakhri digit 0 hai.
- Agar `x > 0`, to slate par har number positive hai, to aakhri digit 1 se 9 me se ek hai. Unme se theek 1 ka remainder sahi hai. Remainders 1 se 8 digits 1 se 8 dete hain, aur remainder 0 digit 9 deta hai.

"Remainder 0 deta hai 9, baaki khud ko dete hain" likhne ka chhota tareeka `x > 0` ke liye `1 + (x - 1) % 9` hai. Check karo: `x = 999` ke liye `998 % 9 = 8`, aur 1 + 8 = 9. `x = 38` ke liye `37 % 9 = 1`, aur 1 + 1 = 2. Dono hamare haath ke kaam se match karte hain.

Isliye hamara plan hai: steps `while` loop se gino, aur aakhri digit formula se nikaalo. Simulation bhi usi digit par khatam hota hai, to formula loop ka muft check hai.

```
for each x:
    last = 0 if x == 0 else 1 + (x - 1) % 9
    y = x, steps = 0
    while y >= 10:
        y = digitSum(y)
        steps = steps + 1
    print steps, last
```

Har number ki keemat O(D) hai, jahan D ≤ 19 digits ki ginti hai.

Ab galat mod.

**Galat mod 1: "digital root x mod 9 hai".** Koi trick yaad rakhta hai aur aakhri digit `x % 9` likh deta hai. **Lekin ye galat jawab deta hai!** 999 ke liye ye `2 9` ki jagah `2 0` print karta hai. 9 ke multiple ka remainder 0 hai, par slate 9 dikhati hai, kyunki positive number ke liye slate kabhi 0 nahi dikhati. Formula ko remainder 0 ko 9 par le jaana chahiye: `1 + (x - 1) % 9` yahi karta hai. Aur `x = 0` ko apna case chahiye, kyunki C++ aur Java me `(0 - 1) % 9` -1 hai, jo kismat se 0 deta, par galat wajah se.

**Galat mod 2: `x` ko `int` me padhna.** Code `int x; cin >> x;` bekasoor lagta hai. **Lekin ye galat jawab deta hai!** 10^18 ke liye `cin` value rakh nahi sakta. Wo 2147483647, sabse bada `int`, rakhta hai aur apna fail flag set karta hai. Pehli line `1 1` ki jagah `3 1` ban jaati hai, jo 2147483647 ka jawab hai. Usse bura, fail flag set hone ke baad har agla `cin >> x` kuch nahi karta, to baaki output kachra hai. Java me `Integer.parseInt("1000000000000000000")` `NumberFormatException` throw karta hai, aur program crash hota hai. Fix C++ me `long long` aur Java me `Long.parseLong` hai.

**Galat mod 3: `do-while` loop.** "Pehle step karo, phir check karo" likhna natural lagta hai. **Lekin ye galat jawab deta hai!** `do-while` loop hamesha kam se kam ek baar chalta hai. 7 ke liye ye digit sum 7 nikaalta hai, 1 step ginta hai, aur `1 7` print karta hai. 0 ke liye ye `1 0` print karta hai. Step 1 me hamare restatement ne pehle hi "jab tak" kaha tha, aur wajah yahi hai.

**C++.** `x` ko `long long` me padho. Ek chhota helper `digitSum(long long v)` likho jo `v % 10` jodta hai aur `v` ke 0 hone tak 10 se divide karta hai. Output 1 string me banao.

**Java.** `x` ke liye `Long.parseLong`, ek static helper `digitSum(long v)`, aur output ke liye `StringBuilder`.

**Python.** `int` ki koi size limit nahi, to yahan Python me input ka jaal nahi hai. Wahi helper aur loop.

**JavaScript.** 10^18, 2^53 se aage hai, to `Number("999999999999999999")` round ho jaata hai aur uske digits badal jaate hain. `x` ko usi string ki tarah rakho jaisa padha tha. Tab pehla step aasaan hai: characters jodo. Nateeja zyaada se zyaada 162 hai, ek chhota number, aur wahan se plain numbers safe hain. Pehle digit sum ka mod 9 remainder bhi `x` jaisa hai, to formula use use kar sakta hai.

## Code likho

Step 3 code hai. Ek helper function main loop ko chhota aur padhne layak rakhta hai. Type karne se pehle checks:

- Kya `x` `long long` (C++) ya `long` (Java) me padha gaya hai, aur JavaScript me string ki tarah?
- Kya loop `while (y >= 10)` hai, taaki 1-digit numbers 0 steps karein?
- Kya `x = 0` ke liye aakhri digit `0` hai, aur warna `1 + (x - 1) % 9`, kabhi seedha `x % 9` nahi?
- Kya har jawab 1 line par 2 numbers hai, aur output ek hi baar print hota hai?

[[code-tabs]]

C++ aur Java versions alag type names ke saath wahi lines hain. Helper `digitSum` akeli jagah hai jo single digits ko chhooti hai, to wahan ka bug har test me dikhta, jo use dhoondhna aasaan banata hai.

## Jaancho aur seekho

Step 4 jaanch hai. Chalo sample 1 chalate hain aur slate dekhte hain.

[[visual:slate-dry-run]]

7 pehle se 1 digit hai: loop shuru nahi hota, aur line `0 7` hai. 38 step 1 me 11 aur step 2 me 2 banta hai: line `2 2` hai. 999 pehle 27 aur phir 9 banta hai: `2 9`. 999 ke liye formula kehta hai `1 + 998 % 9 = 9`, wahi digit jahan loop pahuncha. 0 deta hai `0 0`. 10, 1 step me 1 banta hai: `1 1`.

Agle, step 2 ke edge cases, haath se:

- `10^18`: digit sum 1, to `1 1`. Formula: `(10^18 - 1) % 9` 0 hai (18 nines wala number 999...9), to digit 1 hai.
- `2147483648`: digits ka jod 47, phir 11, phir 2: `3 2`. `int` reader yahan fail hota.
- `9`, `18`, `81`: 9 ke liye 0 steps, 18 aur 81 ke liye 1 step. Har baar digit 9 hai.
- 18 nines: 162, phir 9: `2 9`.
- 13 nines, `9999999999999`: 117, phir 9: `2 9`.

Har galat mod ko apni machine par, kisi judge ke dekhne se pehle, pakadne ka jaldi tareeka: haath se 4 lines type karo, `3`, `7`, `999` aur `1000000000000000000`. Sahi output `0 7`, `2 9` aur `1 1` hai. `do-while` loop pehli line todta hai, `x % 9` doosri, aur `int` reader teesri. 3 numbers, 3 bugs: step 2 ki achhi edge-case list yahi deti hai.

### Ek chhota stress test

Brute force text par kaam karta hai, aur hamara solution formula ke saath numbers par. Inka koi code saajha nahi hai, isiliye stress test kaam ka hai:

```
for t in $(seq 1 300); do
  echo "$t 20 mixed" | python3 gen.py > in.txt
  python3 brute.py < in.txt > want.txt
  ./fast < in.txt > got.txt
  cmp -s want.txt got.txt || { echo "differs on test $t"; cat in.txt; break; }
done
```

`mixed` mode chhote numbers, 9 ke multiples, bahut bade numbers aur 3 steps wale numbers milata hai, to teeno 3 galat mod shuru ke kuch rounds me fail hote hain.

> **Note:** Jab stress test farak dhoondhe, use chhota karo. `in.txt` se lines hatao jab tak 1 number na bache jo abhi bhi alag ho. `999` ya `7` jaisa 1 number bug turant bata deta hai.

**Time complexity:** O(q · D), D ≤ 19 digits ke saath: zyaada se zyaada 3 steps, har ek zyaada se zyaada 19 digits par.

**Space complexity:** output ke alawa O(1).

Dilchasp observations:

- **Bound hi poora solution ho sakta hai.** "Zyaada se zyaada 3 steps" prove karne ne ek fikr ko simple loop bana diya.
- **Statement me mod 9 dikhta hi nahi.** Problem me kahin 9 nahi hai, phir bhi ye baat ki 10, 9 se 1 zyaada hai aakhri digit tay karti hai.
- **Positive number ke liye slate kabhi 0 nahi dikhati,** isiliye remainder 0 ka matlab digit 9 hai.

Humne kaise test kiya:

- Text wale brute force ne har sample, edge aur chhota random test check kiya.
- 9 ke multiples `x % 9` ko pakadte hain.
- 10^17 se 10^18 tak ke numbers `int` reader ko pakadte hain.
- 1-digit numbers 0 se 9, apne alag output test me, `do-while` loop ko pakadte hain.

Aam galtiyan:

- Aakhri digit ke roop me `x % 9`.
- C++ me `int x` ya Java me `Integer.parseInt`.
- `do-while` loop, ya `for` loop jo hamesha ek baar chalta hai.
- JavaScript me 19-digit `x` ke liye `Number(x)`.

Is chapter ki related problems: `second-best-score` (ek aur problem jahan ajeeb cases, jaise ties, jawab tay karte hain) aur `mirror-string-fix` (ek aur problem jahan ek ajeeb case, beech wala akshar, apna alag niyam maangta hai).

Interview follow-ups:

- **Agar `x` me 10^5 tak digits hon to?** Use string ki tarah padho. Pehla digit sum zyaada se zyaada 9·10^5 hai, ek chhota number, aur uske baad wahi loop. Aakhri digit abhi bhi digit sum mod 9 se aata hai.
- **Agar har number ka jawab O(1) me dena ho to?** Formula se aakhri digit O(1) hai. Steps ki ginti ko ek baar digit sum chahiye, jo har digit padhta hai, to steps ke liye O(D) sabse achha mumkin hai.
- **Agar base 10 ki jagah 16 ho to?** Wahi proof 9 ki jagah 15 ke saath chalta hai, kyunki 16, 15 se 1 zyaada hai: `x > 0` ke liye aakhri hex digit `1 + (x - 1) % 15` hai.
- **Agar 1 se `N` tak ke saare `x` me se ginna ho ki kitne digit 7 par khatam hote hain to?** Aakhri digits 9 ke cycle me repeat hote hain: 1, 2, ..., 9, 1, 2, ... To ginti `N / 9` hai, plus 1 agar `N % 9` 7 ya zyaada ho. Numbers par koi loop nahi chahiye.

**Revision card:** `x` ko 64-bit number ki tarah padho, `while (y >= 10) { y = digitSum(y); steps++; }` chalao (zyaada se zyaada 3 steps), aur aakhri digit `x = 0` ke liye 0 aur warna `1 + (x - 1) % 9` print karo. Kabhi `x % 9` nahi, kabhi `int` nahi, kabhi `do-while` nahi.

**Pehle steps ko bound karo: "zyaada se zyaada 3" ka proof seedhe simulation ko hi tez solution bana deta hai.**
