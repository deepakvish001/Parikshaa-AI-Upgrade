## Samasya

**`n` dinon ka record `s` diya hai, practice wale din ke liye `1` aur chhoote hue din ke liye `0`. Theek 1 din kaato aur jo bacha usme `1`s ki sabse lambi line print karo.**

```
Input:
8
11011101

Output:
5
```

Din 3 kaato, pehla `0`. Record `1111101` ban jaata hai, aur usme `1`s ki sabse lambi line 5 din lambi hai. Koi aur choice isse behtar nahi: din 7 kaatne se `1101111` milta hai jiski sabse achhi line 4 hai, aur practice wala din kaatne se bas ek line toot-ti hai.

## Samasya samjho

Turant code par mat koodo. Problem chhota hai, par isme 2 shabd hain jo sab kuch badal dete hain: **theek 1**. To chalo statement ko tod kar dekhte hain.

- **Record:** `0` aur `1` ki string, har din ka 1 character, kram me.
- **Card:** theek 1 din hata deta hai. Us din ke 2 padosi phir paas-paas aa jaate hain. Ye **deletion** hai, flip nahi: din `1` nahi banta, wo gayab ho jaata hai.
- **Streak:** deletion ke baad paas-paas khade `1`s ka sabse lamba block.
- **Ye zaroori hai.** Agar Ishaan ne kabhi koi din nahi chhoda, tab bhi 1 din jaata hai. Yahi hissa aasaani se chhoot jaata hai.

> **Note:** Interview me hal karne se pehle task ko apne shabdon me dohrao: "I delete exactly 1 character, it may be a 1, and I want the longest run of 1s left; on an all-1 string the answer is n - 1." Aisa ek vaakya is problem ke 2 jaal code likhne se pehle hi pakad leta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and s -> scan the record once -> print 1 number
```

### Input ke sawaal

- Kitne din? **1 se 2 · 10^5 tak.**
- Kaunse characters? **Sirf `0` aur `1`.** String ke andar koi space nahi.
- Kya har din `0` ho sakta hai? **Haan.** Tab kahin koi `1` nahi bachta, aur jawab 0 hai.
- Kya har din `1` ho sakta hai? **Haan.** Tab bhi card ek `1` hata deta hai, aur jawab `n - 1` hai.
- Kya `n` 1 ho sakta hai? **Haan.** Akela din kaatne par kuch nahi bachta: jawab 0 hai.

### Output ke sawaal

- Kya print hota hai? **1 integer, sabse achhi line ki lambai.** Kaunsa din kaatna hai wo nahi.
- Kya ye 0 ho sakta hai? **Haan:** saare din chhoote, ya sirf ek din.
- Ye kitna bada ho sakta hai? **Zyada se zyada `n - 1`,** kyunki 1 din hamesha jaata hai. Ye aaraam se `int` me aata hai.

Ab task pata hai. Chalo hal dhoondhte hain.

**Deletion ya flip? Ek chhoti table.** Ye 2 niyam aasaani se gadbad ho jaate hain, to chalo inhe record `1101` par saath-saath rakhte hain:

| card | din 3 ka kya hota hai | baad me record | sabse lambi line |
|---|---|---|---|
| deletion (ye problem) | gayab ho jaata hai | `111` | 3 |
| flip (alag problem) | `1` ban jaata hai | `1111` | 4 |

Flip 4 din rakhta hai, deletion 3. Jo window hum dhoondhenge wo dono case me same hai; sirf score 1 se badalta hai. Ye table yaad rakho: neeche har jagah `- 1` isi ki wajah se hai.

## Hal tak pahuncho

Chalo kuch records haath se hal karte hain.

**Example 1:** `11011101` → `5`.

**Kyun ye example?** Isme 2 chhoote hue din hain, aur dono barabar choice nahi hain. Din 3 kaatne se 2 ki line 3 ki line se judti hai. Din 7 kaatne se 3 ki line 1 ki line se judti hai. Jawab ko 2 jodon me se behtar chahiye, to jo hal sirf pehla `0` ya sirf aakhri wala dekhta hai wo fail ho sakta hai.

**Example 2:** `11111` → `4`.

**Kyun ye example?** Kaatne ke liye koi `0` nahi hai, to ek `1` ko jaana padega. Ye jaal apne sabse saaf roop me hai: seedha jawab "5, kuch toota nahi" galat hai.

**Example 3:** `110011011` → `4`.

**Kyun ye example?** Isme 2 chhoote hue din paas-paas hain, din 3 aur 4 par. Unme se ek kaatne par doosra wahin rehta hai, to dono taraf ki lines kabhi nahi judtin. Sabse achhi choice din 7 hai, jo `11` aur `11` ko 4 me jodta hai.

**Example 4:** `1` → `0`, aur `00000` → `0`.

**Kyun ye example?** Ye sabse chhote jawab hain. Ek din ho to record khaali ho jaata hai. Koi `1` hi na ho to ginne ko kuch nahi, chahe kuch bhi kaato.

Chalo din 1 se shuru karte hain aur Example 1 ko har din kaat kar hal karte hain, sabse seedha tareeka.

- Din 1 kaato: `1011101`, lines 1, 3, 1 → best 3.
- Din 2 kaato: `1011101`, wahi → 3.
- Din 3 kaato: `1111101`, lines 5, 1 → 5.
- Din 4 kaato: `1101101`, lines 2, 2, 1 → 2.
- Din 5 kaato: `1101101` → 2.
- Din 6 kaato: `1101101` → 2.
- Din 7 kaato: `1101111`, lines 2, 4 → 4.
- Din 8 kaato: `1101110`, lines 2, 3 → 3.

Sabse achha 5 hai, din 3 se.

Observations:

- **Jab koi `0` maujood ho, to `1` kaatna kabhi madad nahi karta.** Wo sirf ek line chhoti karta hai ya use todta hai. `0` kaatna har line ko rakhta hai aur unme se 2 ko jod sakta hai.
- **To kaam ki chaal ye hai: 1 chhoota hua din chuno aur uske 2 taraf ki lines jodo.** Nayi line hai "uske theek pehle ke `1`s" plus "uske theek baad ke `1`s".
- **Judi hui line record ka ek block hai jisme theek 1 `0` hai.** Ulta padho: koi bhi block lo jisme zyada se zyada 1 `0` ho, wo `0` kaato, aur block ka baaki hissa `1`s ki line hai.
- **Jawab hai "zyada se zyada 1 zero wala sabse lamba block" minus 1.** Agar block me 1 zero hai, to wahi zero kata hua din hai. Agar usme koi zero nahi (poora record `1`s ka hai), to card phir bhi uska 1 din hatata hai. Dono tarah, block ka 1 din jaata hai.

**Recap.** (1) Sirf chhoota hua din kaatne laayak hai, jab tak koi ho. (2) Chhoota hua din kaatne se uske 2 taraf ki lines judti hain. (3) Judi hui line 1 zero wala window hai, us zero ke bina. (4) Bina zero wala record bhi 1 din khota hai. To: **zyada se zyada 1 zero wala sabse lamba window, minus 1.**

Wo aakhri observation hi poora problem hai. Use use karne se pehle chalo pakka kar lein ki pehla observation sach me sahi hai, kyunki sab kuch usi par tika hai. Maan lo record me kam se kam 1 `0` hai, aur hum uski jagah ek `1` kaatte hain. Wo `1` kisi line ka hissa tha. Use hataane se wo line 1 chhoti hoti hai aur baaki har line waisi hi rehti hai, to deletion ke baad sabse lambi line pehle wali sabse lambi line se zyada nahi hoti. Ab wo `0` kaato jo sabse lambi line ke bagal me khada hai (aisa hamesha ek hota hai, jab tak sabse lambi line poora record na bhar de, jo `0` maujood hone par ho hi nahi sakta). Wo line poori bachti hai aur apne padosi se jud kar badh sakti hai. To koi na koi `0` hamesha kisi bhi `1` jitna achha hai.

Ye pakka hone ke baad, recap "ek deletion chuno" ko "**zyada se zyada 1 zero wala sabse lamba window** dhoondho" me badal deta hai, jo is chapter ke lesson ki pehli shakal thi.

**Pehle ek galat raasta.** Window problem hal karke uski lambai print karne ka mann karta hai. Example 1 me zyada se zyada 1 zero wala sabse lamba window din 1 se 6 hai, `110111`, lambai 6. To hum 6 print karte hain. **Lekin ye galat jawab hai!** Din 3 ka `0` window ke andar hai, aur card use hata deta hai, to sirf 5 din bachte hain. **Seekh: jab window "kisi badlaav ke baad ki cheez" dikhata hai, to dekho wo badlaav lambai ke saath kya karta hai. Yahan delete hua din ghatana padega.**

**Doosra galat raasta.** Ise theek karne ke baad koi jawab likhta hai "window ki lambai minus usme zeros ki ginti". 1 zero wale window par ye sahi hai. Example 2, `11111`, par window me 0 zeros hain aur formula 5 deta hai. **Lekin ye galat jawab hai!** Card zaroori hai, aur poore `1` wale record par wo practice wala din hatata hai. **Seekh: niyam ka har shabd padho. "Theek 1" ka matlab hai ki lambai hamesha 1 ghatti hai, zero ho ya na ho.** To har window ka jawab seedha `length - 1` hai, jo window `s[left..right]` ke liye `right - left` hai.

### Brute force

Seedha tareeka kahani ke saath chalta hai: har din ko kata hua din maan kar dekho, uske bina record banao, aur uski sabse lambi line dhoondho.

```
best = 0
for each day i:
    rest = s without s[i]
    best = max(best, longest run of 1s in rest)
print best
```

Ye saaf taur par sahi hai, kyunki ye card ka har mumkin istemaal aazmata hai. Iski keemat hai `n` deletions guna `n` characters dobara banane aur scan karne ke, yaani O(n^2).

Thoda smart brute force window ka idea 2 pointers ke bina use karta hai: har shuruaati din `i` se right ki taraf chalo jab tak zyada se zyada 1 zero dikha ho, aur score `length - 1` do.

```cpp
int best = 0;
for (int i = 0; i < n; i++) {
    int zeros = 0, j = i;
    while (j < n) {
        if (s[j] == '0' && ++zeros > 1) break;
        j++;
    }
    best = max(best, j - i - 1);   // the window s[i..j-1], minus the struck-out day
}
```

```java
int best = 0;
for (int i = 0; i < n; i++) {
    int zeros = 0, j = i;
    while (j < n) {
        if (s.charAt(j) == '0' && ++zeros > 1) break;
        j++;
    }
    best = Math.max(best, j - i - 1);   // the window s[i..j-1], minus the struck-out day
}
```

Ye kitna dheema hai? Jab chhoote hue din bahut hon, har walk jaldi ruk jaati hai. Jab wo kam hon, har walk door tak chalti hai. Agar koi `0` hi na ho, to din `i` se walk ant tak pahunchti hai: `n + (n - 1) + ... + 1`, lagbhag `n^2 / 2` steps. `n = 2 · 10^5` ke liye ye `2 · 10^10` steps hain. C++ me hamare tests is tarah 6 se 8 second lete hain, 1 second ki limit ke saamne.

Barbaadi kahan hai? Din `i + 1` se walk lagbhag poori din `i` wali walk dohraati hai. Jab hum shuruaat ko 1 din right khiskaate hain, to door wala sira sirf ruk sakta hai ya right ja sakta hai, kabhi left nahi: zyada se zyada 1 zero wala block aage se ek din kaatne par bhi valid rehta hai. To peeche chalne ki koi wajah nahi.

### Optimal

2 pointers rakho, `left` aur `right`, aur `s[left..right]` ke andar chhoote hue dinon ki ginti `zeros`.

1. `right` ko 1 din ek baar me badhao. Agar `s[right]` `0` hai, to `zeros` me 1 jodo.
2. **Jab tak** `zeros > 1` hai, window toota hua hai. `left` ko 1 right khiskaao; agar jaane wala din `0` hai, to `zeros` se 1 ghatao.
3. Ab window me zyada se zyada 1 zero hai. Uska score `right - left` hai: lambai `right - left + 1`, minus kata hua din. Sabse achha rakho.

Har din window me ek baar aata hai (jab `right` us tak pahunchta hai) aur zyada se zyada ek baar jaata hai (jab `left` use paar karta hai). Kul milakar zyada se zyada `2n` pointer moves, yaani O(n) time aur O(1) extra space.

Chalo Example 1, `s = 11011101`, 0-based positions ke saath chalate hain (din = position + 1):

| right | s[right] | jodne ke baad zeros | shrink ke baad left | score right - left | best |
|---|---|---|---|---|---|
| 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 0 | 1 | 1 |
| 2 | 0 | 1 | 0 | 2 | 2 |
| 3 | 1 | 1 | 0 | 3 | 3 |
| 4 | 1 | 1 | 0 | 4 | 4 |
| 5 | 1 | 1 | 0 | 5 | 5 |
| 6 | 0 | 2 → 1 | 3 | 3 | 5 |
| 7 | 1 | 1 | 3 | 4 | 5 |

`right = 6` par doosra `0` andar aata hai. `while` `left` ko 0 se 3 tak le jaata hai: positions 0 aur 1 `1`s hain aur `zeros` nahi badalte; position 2 purana `0` hai, to `zeros` wapas 1 ho jaata hai aur loop `left = 3` par rukta hai. Ab window `s[3..6] = 1110` hai, jiska matlab hai "din 4 se 7, din 7 kaato". Best 5 hi rehta hai, jo `right = 5` par mila tha: window `s[0..5] = 110111`, din 3 kaato.

Ab Example 2, `11111`: `zeros` 0 rehta hai, `left` 0 rehta hai, aur scores 0, 1, 2, 3, 4 hain. Jawab 4 hai, bina kisi special case ke. Formula `right - left` bina zero wale window se pehle hi 1 din hata deta hai.

Aur Example 3, `110011011`: position 3 par doosra `0` aata hai, aur `left` position 2 ke aage chala jaata hai, bachta hai `s[3..3] = 0`. Wahan se window `s[3..5] = 011` tak badhta hai (score 2), phir position 6 doosra `0` laati hai, `left` 4 tak chalta hai, aur window `s[4..8] = 11011` tak badhta hai, score 4. Yahi jawab hai.

> **Note:** Shrink ek `while` hai, aur wo ginti check karta hai, `zeros > 1`. Ek `if` jo `left` ko sirf 1 kadam khiskaata hai, dono zeros ko window ke andar chhod sakta hai, jaise jab jaane wala din `1` ho. `while` tab tak chalta hai jab tak window phir valid na ho jaaye, aur tabhi score `right - left` card ke ek asli istemaal ka score hai.

**Ye sahi kyun hai?** Har `right` ke liye loop `left` ko us sabse chhoti position par chhodta hai jahan `s[left..right]` me zyada se zyada 1 zero ho. `right` par khatam hone wala aur pehle shuru hone wala koi bhi window 2 ya zyada zeros rakhta hai, to wo allowed nahi. To har `right` ke liye hum wahan khatam hone wala sabse lamba allowed window score karte hain, aur poore record ka sabse achha window kisi na kisi `right` par khatam hota hai. Aur har allowed window card ke ek asli istemaal se judta hai: uska zero kaato, ya zero na ho to uska koi bhi din. To sabse achha score theek sabse achhi streak hai.

**Ise dekhne ka ek aur tareeka: har zero ke aas-paas ki lines.** Position `i` par har `0` ke liye, `before[i]` uske theek pehle khatam hone wali `1`s ki line ki lambai ho aur `after[i]` uske theek baad shuru hone wali line. Wo `0` kaatne se `before[i] + after[i]` milta hai. Saare zeros par maximum lo; agar koi `0` nahi hai, to jawab `n - 1` hai. Ye bhi O(n) hai, 2 extra arrays ke saath. Ye achha hal hai, aur window ki achhi jaanch bhi, par isme special case haath se likhna padta hai. Use bhool kar `n` print karna hamare tests ke wrong solutions me se ek hai. Window ko special case muft me milta hai.

Ye raha wo version, kyunki ye achhi doosri raay hai:

```cpp
vector<int> before(n), after(n);
for (int i = 0; i < n; i++) before[i] = s[i] == '1' ? (i ? before[i - 1] : 0) + 1 : 0;
for (int i = n - 1; i >= 0; i--) after[i] = s[i] == '1' ? (i + 1 < n ? after[i + 1] : 0) + 1 : 0;
int best = -1;
for (int i = 0; i < n; i++)
    if (s[i] == '0') best = max(best, (i ? before[i - 1] : 0) + (i + 1 < n ? after[i + 1] : 0));
if (best < 0) best = n - 1;   // no missed day: the card removes a practised day
```

```java
int[] before = new int[n], after = new int[n];
for (int i = 0; i < n; i++) before[i] = s.charAt(i) == '1' ? (i > 0 ? before[i - 1] : 0) + 1 : 0;
for (int i = n - 1; i >= 0; i--) after[i] = s.charAt(i) == '1' ? (i + 1 < n ? after[i + 1] : 0) + 1 : 0;
int best = -1;
for (int i = 0; i < n; i++)
    if (s.charAt(i) == '0') best = Math.max(best, (i > 0 ? before[i - 1] : 0) + (i + 1 < n ? after[i + 1] : 0));
if (best < 0) best = n - 1;   // no missed day: the card removes a practised day
```

`best` -1 se shuru hota hai taaki "koi zero nahi dikha" aasaani se pakda jaa sake. Example 1 me position 2 wale `0` ke `before = 2` aur `after = 3` hain, jo 5 dete hain, aur position 6 wale `0` ke `before = 3` aur `after = 1`, jo 4 dete hain. Jawab 5 hai, window jaisa hi. Example 3 me positions 2 aur 3 ke `0`s `2 + 0` aur `0 + 2` dete hain, aur position 6 ka `0` deta hai `2 + 2 = 4`. Dono tareeke sehmat hain, jo hum doosri raay se chahte hain.

**Complexity ke dabbe.** Brute force O(n^2) hai. O(n log n) ka matlab sorting ya binary search hota, aur dono fit nahi baithte: din kram me rehne chahiye, aur yahan search karne laayak kuch monotone nahi. O(n) ka matlab hai 1 pass jisme har kadam par average O(1) kaam, aur 2 pointers theek yahi dete hain. Hum O(n) se behtar nahi kar sakte, kyunki har din kam se kam padhna to padega.

## Code likho

Agar upar ki table saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `zeros` tab badhta hai jab `right` par `0` aata hai, aur sirf tab ghatta hai jab `left` par `0` jaata hai?
- Kya shrink ek `while (zeros > 1)` hai, score se pehle?
- Kya score `right - left` hai, `right - left + 1` nahi?
- Kya poore `1` wala record `n - 1` aur 1 din wala record 0 deta hai, bina kisi `if` ke?
- Kya string 1 token ki tarah padhi gayi, C++ aur Java me fast input ke saath?

**C++.**

```cpp
int best = 0, zeros = 0, left = 0;
for (int right = 0; right < n; right++) {
    if (s[right] == '0') zeros++;
    while (zeros > 1) {
        if (s[left] == '0') zeros--;
        left++;
    }
    best = max(best, right - left);
}
```

**Java.**

```java
int best = 0, zeros = 0, left = 0;
for (int right = 0; right < n; right++) {
    if (s.charAt(right) == '0') zeros++;
    while (zeros > 1) {
        if (s.charAt(left) == '0') zeros--;
        left++;
    }
    best = Math.max(best, right - left);
}
```

2 programs line-ba-line milte hain. Java me `String` par `s.charAt(i)` tez hai; yahan `char[]` ki zaroorat nahi. C++ me record ko `cin >> s` se `std::string` me padho; `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` ke saath 2 · 10^5 characters me koi time nahi lagta.

**Ek stress test.** Har din kaat kar dekhne wala brute force Python me 6 lines ka hai. Use window ke khilaaf 1 se 12 lambai ke random records par chalao, `0`s aur `1`s ke random mix ke saath. Kuch hi second me ye har chook dikha deta hai: score ka `+ 1` lagbhag har record par fail hota hai, aur bina zero ke `n` print karna pehle hi poore `1` wale record par fail hota hai. Chhote records fail hone wala case padhna bhi aasaan banate hain.

**Record ko string ki tarah padho, number ki tarah nahi.** `0011` jaisa record number jaisa dikhta hai, aur kuch learners use `cin >> x` se `long long` me, ya Python me `int(input())` se padhte hain. Isse aage ke zeros gir jaate hain (`0011` ban jaata hai 11) aur lambe records me overflow hota hai ya bahut bada integer banta hai. Record text hai: C++ me `string` me, Java me `String` me padho, aur Python me `str` (ya bytes) hi rakho.

[[code-tabs]]

C version wahi loop hai, `scanf("%s")` se padhe gaye `char` array par. JavaScript version poora stdin padhta hai, doosre token ko record maanta hai aur wahi loop chalata hai. Saare 5 versions string ke alawa sirf 3 integers rakhte hain.

## Jaancho aur seekho

Chalo code ko Sample 1, `11011101`, par chalaate hain. Hum window ko badhte dekhenge, doosre chhoote hue din ko `left` ko din 3 ke aage dhakelte dekhenge, aur best score ko 5 par tike dekhenge.

[[visual:tabla-streak-dry-run]]

Window 1 chhoote hue din ke saath din 1 se 6 tak badhta hai aur 5 score karta hai. Din 7 doosra chhoota hua din laata hai, to `left` din 3 ke aage chala jaata hai. Baad ke windows 3 aur 4 score karte hain, to 5 print hota hai.

**Time complexity:** O(n). `right` `n` baar chalta hai aur `left` kul milakar zyada se zyada `n` baar, to poora run zyada se zyada `2n` steps hai. `n = 2 · 10^5` ke liye ye lagbhag `4 · 10^5` steps hain, har shuruaat se walk ke `2 · 10^10` ke saamne.

**Space complexity:** input string ke alawa O(1): 3 integers.

Dilchasp observations:

- **Deletion ek window ban jaata hai.** "1 element hatao, phir naapo" badal gaya "zyada se zyada 1 kharab element wala window dhoondho" me. Ye mod yaad rakhne laayak hai: bahut se "zyada se zyada k cheezein badlo" problems zyada se zyada k kharab cheezon wala window ban jaate hain.
- **Deletion lambai khata hai, flip nahi.** Agar card `0` ko `1` bana deta, to jawab khud window ki lambai hota. Yahan din gayab ho jaata hai, to jawab lambai minus 1 hai. Wahi window, alag score.
- **"Theek" banaam "zyada se zyada".** "Zyada se zyada 1 din kaato" ke saath poore `1` wala record `n` deta. "Theek 1" ke saath ye `n - 1` deta hai. 1 shabd, 1 test, 1 alag jawab.
- **Window sirf ek ginti yaad rakhta hai.** Hum kabhi store nahi karte ki zero kahan hai; `zeros` aur 2 pointers kaafi hain, kyunki `while` `left` ko aage chala kar purana zero phir dhoondh leta hai. Jo version aakhri zero ki position yaad rakhta hai wo `left` ko 1 kadam me wahan kuda sakta hai, wahi idea kam chalne ke saath.
- **Pointers sirf right chalte hain.** Yahi lesson ka amortised tark hai: har din ek baar aata hai aur ek baar jaata hai, to loop ke andar loop hone par bhi kul kaam linear hai.

Humne kaise test kiya:

- Har kata hua din aazmane wale brute force ne har chhota test check kiya.
- Bina `0` wale records, lambai 2, 2000 aur 2 · 10^5, `n - 1` ki jagah `n` print karna pakadte hain.
- Bina `1` wale records aur 1 din ke records jawab 0 check karte hain.
- Pehle din, aakhri din aur beech me akela `0` check karta hai ki window poora record dhakta hai.
- Paas-paas 2 `0`s check karte hain ki 2 chhoote hue dinon ke aar-paar 2 lines na judein.
- Har sample score ka `+ 1` pakadta hai.
- Sirf kuch `0`s ya ek bhi nahi wale 2 · 10^5 dinon ke records har shuruaat se walk ko `2 · 10^10` steps lene par majboor karte hain.

Yahan kaam aane wali aadat: statement padhne ke baad, code likhne se pehle, uske khaas shabdon ko test karne wale 3 sabse chhote inputs (`1`, `11`, `0`) aur unke jawab (0, 1, 0) likho. Ek minute lagta hai, aur unme se 2 is problem ke 2 jaal pakad lete hain.

Aam galtiyan:

- Window ki lambai, `right - left + 1`, print karna, to har jawab 1 zyada.
- Card ko optional maan kar poore `1` wale record par `n` print karna.
- Card ko flip maanna, to kata hua `0` practice wala din gina jaata hai.
- Koi bhi din jaane par `zeros` ghatana, sirf `0` jaane par nahi.
- Har shuruaati din se walk dobara shuru karna, jo O(n^2) hai.

Is chapter ke related problems: `longest-ones-after-k-flips` (zyada se zyada `k` zeros wala wahi window, jahan flip lambai rakhta hai), `longest-same-after-k-replacements` (window tab valid hai jab uski lambai minus sabse common letter zyada se zyada `k` ho) aur `longest-at-most-two-kinds` (andar alag-alag values ki ginti se seemit window).

Interview follow-ups:

- **Agar card zyada se zyada `k` din kaat sake to?** Window zyada se zyada `k` zeros allow karta hai, aur jawab window ki lambai minus uske andar ke zeros hai. `1` kaatna kabhi madad nahi karta, to sirf zeros kat-te hain, aur poore `1` wala record `n` deta hai. Code se pehle interviewer ke saath "theek" banaam "zyada se zyada" par baat karo.
- **Agar card optional ho to?** Tab jawab zyada se zyada 1 zero wala sabse lamba window hai, minus uske andar ke zeros: poore `1` wale record par `n`.
- **Agar ye bhi print karna ho ki kaunsa din kaatna hai?** Sabse achhe window ke `right` aur `left` yaad rakho; din uske andar ka `0` hai, ya `0` na ho to uska koi bhi din.
- **Agar record 1 din ek baar me aaye aur har din ke baad jawab dena ho?** Window online kaam karta hai: har naye din ke baad `best` ab tak ke record ka jawab hai.
- **Agar record circular ho, yaani aakhri din ke baad pehla din aaye?** Window ko do baar likhe record par chalao, deletion ke baad windows ko `n - 1` din tak seemit rakh kar, ya wrap-around wali line alag se sambhalo.

**Revision card:** zyada se zyada 1 zero wala sabse lamba window; jawab = `right - left` (lambai minus kata hua din); saare `1`s `n - 1` dete hain, 1 din 0 deta hai; O(n), O(1) space; window ki lambai kabhi print mat karo, card kabhi mat chhodo.

**Jab problem kahe "theek 1 hatao", to wo window dhoondho jo hataayi gayi cheez rakhta hai, aur phir har baar use lambai se ghatao.**
