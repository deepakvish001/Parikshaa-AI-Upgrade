## Samasya

**`t` test cases hain. Har ek me `n` aur 2 alag digits `a < b` milte hain. 1 se `n` tak ke wo numbers gino jinka har digit `a` ya `b` hai.**

```
Input:
3
50 4 7
20 1 2
7 5 9

Output:
4
4
1
```

Pehle test me 50 tak ke achche numbers 4, 7, 44 aur 47 hain. Agla, 74, pehle hi 50 se bada hai. Doosre test me ye 1, 2, 11 aur 12 hain; 21 to 20 se bada hai. Teesre test me sirf 5 hi 7 se zyaada nahi.

## Samasya samjho

Kahani: Ramesh Jaipur ki ek nayi colony ke gates par house numbers paint karta hai. Uske stencil box ke zyaadatar tukde kho gaye; sirf digits `a` aur `b` bache hain. Wo koi house number tabhi paint kar sakta hai jab uska har digit `a` ya `b` ho. Ghar 1 se `n` tak numbered hain. Aaj wo kitne gates paint kar sakta hai? Aise number ko hum **achcha** kehte hain.

**Pehla sawaal jo poochna hai.** Ye chapter aasaan problems ko kuch families me baantta hai. Ye **digits** family ki hai, upar se counting ke saath. Iske liye pehla sawaal hai: *is digit property wale numbers kul mila kar hote hi kitne hain?* Agar jawab "bahut kam" hai, to kisi chaalaak counting ki zaroorat nahi. Hum unhe seedha list kar sakte hain.

Input aur output, sawaalon ki shakal me:

- **`n` kya hai?** 10^9 tak. Sirf isi se pata chalta hai ki jab tests bahut hon to 1 se `n` tak chalna bahut dheema hai.
- **`a` aur `b` kya hain?** 1 se 9 tak ke 2 alag digits, `a < b` ke saath. 0 inme kabhi nahi hota, to aage wale 0 ki chinta kabhi nahi.
- **Kitne tests?** 1000 tak.
- **Print kya karna hai?** Har test ka 1 number: 1 se `n` tak ke achche numbers ki ginti.
- **Kya khud `n` gina jaata hai?** Haan, "1 se `n` tak" me `n` shaamil hai. Agar `n` achcha hai, to wo ginta hai.

> **Note:** "1 se `n` tak" dono taraf inclusive hai. Jab khud `n` me wo property ho, to use ginna hi hai. Aisa `n` apne tests me daalo: yahan, digits 4 aur 7 ke saath `n = 47` me 47 ginna chahiye.

Solution ki shakal:

```
read t -> for each test: read n, a, b -> list good numbers up to n -> print the count
```

## Hal tak pahuncho

**Chhote cases haath se.** `a = 4`, `b = 7` lo, aur `n` ko 9, 99, 999 rakho.

- `n = 9`: achche numbers 4 aur 7 hain. Ginti 2.
- `n = 99`: 44, 47, 74, 77 jodo. Ginti 2 + 4 = 6.
- `n = 999`: 444, 447, 474, 477, 744, 747, 774, 777 jodo. Ginti 6 + 8 = 14.

Gintiyan 2, 6, 14 hain. Agli 30 hogi. Har ek 2 ki kisi power se 2 kam hai: 4 - 2, 8 - 2, 16 - 2, 32 - 2.

**Andaaza (guess).** `L` digits wale theek 2^`L` achche numbers hote hain, to sabse bade `k`-digit number tak unki ginti 2 + 4 + ... + 2^`k` = 2^(`k`+1) - 2 hai.

**Proof.** `L` digits wala achcha number `L` jagahon ki ek row hai, aur har jagah `a` ya `b` rakhti hai. Choices ek doosre se aazaad hain: pehli jagah ke liye 2, doosri ke liye 2, aur aise hi. Isse 2 · 2 · ... · 2 = 2^`L` alag numbers milte hain, aur sab alag hain kyunki wo kisi jagah par alag hain. Jod 2 + 4 + ... + 2^`k` barabar 2^(`k`+1) - 2 hai: isme 2 jodo, aur 2 + 2 = 4, 4 + 4 = 8, ..., 2^`k` + 2^`k` = 2^(`k`+1).

Ye proof pehle sawaal ka jawab deta hai. Yahan har `n` zyaada se zyaada 10^9 hai, jisme 10 digits hain, aur 10-digit achcha number kam se kam 1111111111 hai, jo 10^9 se upar hai. To sirf lengths 1 se 9 maayne rakhti hain, aur kul mila kar zyaada se zyaada 2^10 - 2 = 1022 achche numbers hain. 1022 bahut chhota hai. Hum har ek ko bana sakte hain aur har ek ko `n` se compare kar sakte hain.

**Example 1:** `n = 50`, `a = 4`, `b = 7` → 4.

**Kyun ye example?** Ye ek poori length aur ek kati hui length dikhata hai. Dono 1-digit achche numbers ginte hain. 4 achche 2-digit numbers me se sirf 44 aur 47 hi 50 se zyaada nahi.

**Example 2:** `n = 45`, `a = 4`, `b = 7` → 3.

**Kyun ye example?** `n` digit 4 se shuru hota hai, jo hamare 1 digit hai. 4 se shuru hone wale kuch achche numbers ginte hain (44) aur kuch nahi (47). Jo rule sirf `n` ka pehla digit dekhta hai, wo ye nahi dekh sakta.

**Example 3:** `n = 1000000000`, `a = 4`, `b = 7` → 1022.

**Kyun ye example?** Ye sabse bada `n` hai. 1 se 9 digits wale saare achche numbers isse neeche hain, aur 10 digits wala koi nahi. Jawab poora 2^10 - 2 = 1022 hai.

**Example 4:** `n = 7`, `a = 5`, `b = 9` → 1.

**Kyun ye example?** `n` me 1 digit hai, aur 2 one-digit achche numbers me se sirf 1 kaafi chhota hai.

### Brute force

1 se `n` tak har number ko digit by digit check karo:

```
count = 0
for x = 1 .. n:
    if every digit of x is a or b: count = count + 1
print count
```

Ye seedha sahi hai. Lekin `n` = 10^9 ke liye ye 10^9 numbers dekhta hai. Zyaadatar aakhri digit par hi fail ho jaate hain, to har check jaldi hota hai, aur phir bhi aisa 1 test hamari machine par C++ me lagbhag 1 second leta hai. Us size ke 1000 tests ke saath ise lagbhag 1000 seconds chahiye. Ise hum chhote `n` ke checker ki tarah rakhte hain.

### Optimal

Achche numbers ko dhoondhne ki jagah unhe banao.

**Fact 1: length `L + 1` ka har achcha number, length `L` ka ek achcha number hai jiske aakhir me 1 aur digit hai.** Achche number ka aakhri digit hatao: jo bachta hai wo bhi sirf `a` aur `b` use karta hai. To agar hum length `L` ka har achcha number lein aur uske baad `a` ya `b` likhein, to length `L + 1` ka har achcha number milta hai, har ek theek ek baar. Numbers me, `x` ke baad digit `d` likhna `10 · x + d` deta hai.

**Fact 2: agar `y` `n` se bada hai, to `y` se bana har number bhi bada hai.** `y` ke baad digit likhna `10 · y + d` deta hai, jo `y` se bada hai. To jaise hi koi number `n` ke paar jaaye, hum use, aur usse ugne wali har cheez ko, phenk sakte hain.

Isse ek chhota loop banta hai, level by level:

```
count = 0
level = [0]            (the empty number)
while level is not empty:
    next = []
    for x in level:
        for d in (a, b):
            y = 10 * x + d
            if y <= n:
                count = count + 1
                add y to next
    level = next
print count
```

Hum 0 se shuru karte hain "khaali number" ki tarah, to pehla level khud `a` aur `b` deta hai. Har level 1 digit lamba hai. Loop tab rukta hai jab nayi length ka koi number `n` se zyaada na ho, yani koi bhi nahi bachta.

Chalo Example 1 chalate hain: `n = 50`, digits 4 aur 7. 0 se humein 4 aur 7 milte hain, dono 50 se zyaada nahi: ginti 2. 4 se 44 aur 47 milte hain, dono theek: ginti 4. 7 se 74 aur 77 milte hain, dono bahut bade. Agla level [44, 47] hai. Unse 444, 447, 474, 477 milte hain, sab bahut bade. Level khaali hai, aur jawab 4 hai.

**Ye tez kyun hai?** Jo bhi number hum `count` me jodte hain wo `n` tak ka ek alag achcha number hai, to aise zyaada se zyaada 1022 hain. Har ek ko 2 bachche banane ke liye ek baar aur dekha jaata hai. To 1 test kuch hazaar steps leta hai, aur 1000 tests kuch million. Ye kuch bhi nahi.

**Galat mod 1: pehle digit wala shortcut.** Ek chaalaak dikhne wala formula: `n` se chhote saare achche numbers gino (yani 2 + 4 + ... ), aur phir poori length me se wo 2^(`len`-1) achche numbers gino jo `n` ke pehle digit se chhote digit se shuru hote hain. Ye dono samples par chalta hai. `n = 50` ke liye pehla digit 5 hai, aur 4 chhota hai, to ye 2 jodta hai: total 2 + 2 = 4, sahi. **Lekin ye galat jawab deta hai!** `n = 45` ke liye pehla digit 4 hai. Koi digit 4 se chhota nahi, to ye kuch nahi jodta aur 2 print karta hai. Asli jawab 3 hai, kyunki 44 ginta hai. Shortcut un numbers ko bhool jaata hai jo `n` ke **usi** digit se shuru hote hain; unke liye doosra digit faisla karta hai, phir teesra, aur aise hi. Formula samples par fit hua, aur humne kabhi nahi poocha ki jab `n` `a` ya `b` se shuru ho tab kya hota hai.

**Galat mod 2: overflow hone wala `int`.** Java aur C++ me `n` `int` me fit hota hai (10^9, 2147483647 se neeche hai), to bane hue numbers ko bhi `int` me rakhne ka mann karta hai. Ab 9-digit achcha number 444444444 lo. Loop `10 · 444444444 + 4` = 4444444444 nikalta hai. Ye 2147483647 se upar hai, to `int` me ye ghoom kar 4444444444 - 4294967296 = 149477148 ban jaata hai. Ye bada `n` hone par `n` se zyaada nahi, to ek aisa number gina jaata hai jo hai hi nahi, aur uske apne bachche ek kachre value se bante hain. Bug tabhi dikhta hai jab `n` itna bada ho ki 9-digit achche numbers tak pahunche. `x` aur `y` ke liye C++ me `long long` aur Java me `long` use karo.

**Galat mod 3: brute force hi rakhna.** Ye har chhota test paas karta hai, aur phir 10^9 ke paas bahut saare `n` wala test minutes leta hai.

> **Note:** Achche numbers ki ginti bahut chhoti ho sakti hai, chahe `n` bahut bada ho. "`n` tak kitne numbers me property P hai" ginne se pehle poochho ki property P wale numbers kul mila kar kitne hain. Agar kuch hazaar hain, to unhe generate karo.

**Ek aur sahi tareeka.** Hum bina banaye bhi gin sakte hain, digit by digit, jaise `n` ko baayen se padhte hain. `n` se chhote saare achche numbers 2^(`len`) - 2 dete hain. Phir `n` ke digits par chalo: har jagah, `n` ke us digit se chhota har allowed digit 2^(bachi jagahein) jodta hai; agar `n` ka digit khud `a` ya `b` hai, to agli jagah par jao, warna ruk jao. Agar hum aakhir tak pahunch gaye, to khud `n` achcha hai, 1 jodo. Ye galat mod 1 ka sahi version hai. Ye O(digits) hai, lekin isme 1 step galat karna aasaan hai, aur upar wali listing par bharosa karna aasaan hai.

Chalo ise `n = 474` aur digits 4 aur 7 par chalate hain, ye dekhne ke liye ki ye sach me galat mod 1 theek karta hai. Chhote numbers 2 + 4 = 6 dete hain. Jagah 1: wahan `n` me 4 hai; koi allowed digit chhota nahi, aur 4 allowed hai, to hum aage badhte hain. Jagah 2: `n` me 7 hai; allowed digit 4 chhota hai, to numbers 44x 2^1 = 2 jodte hain, aur 7 allowed hai, to hum aage badhte hain. Jagah 3: `n` me 4 hai; kuch chhota nahi, 4 allowed hai, aur hum aakhir tak pahunch gaye, to khud `n` 1 jodta hai. Total 6 + 2 + 1 = 9. List karke check: 4, 7, 44, 47, 74, 77, 444, 447, 474. Ye 9 hain. Pehle digit wala shortcut yahan sirf 6 print karta.

**C++.** `n` ko `long long` me padho, aur `x` aur `y` ko `long long` rakho. Ek `vector<long long>` ek level rakhta hai. `for (int d : {a, b})` 2 digits par loop karta hai.

**Java.** `n`, `x`, `y` aur `count` ke liye `long` use karo. Ek `ArrayList<Long>` ek level rakhti hai; ek length ke zyaada se zyaada 512 numbers hote hain, to yahan boxing ka koi kharcha nahi. `BufferedReader` aur `StringTokenizer` se padho, jawab 1 `StringBuilder` me jama karo.

**Python.** Integers kabhi overflow nahi hote, to loop bilkul pseudocode jaisa hai. 1000 tests me se har ek ke liye 1022 numbers banana lagbhag ek million chhote steps hain, time limit ke kaafi andar.

## Code likho

Type karne se pehle check karo:

- Kya C++ aur Java me `x` aur `y` 64-bit hain?
- Kya test `y <= n` hai, taaki achcha hone par khud `n` gine?
- Kya hum khaali number 0 se shuru karte hain, taaki 1-digit numbers `a` aur `b` gine jaayein?
- Kya har test ke liye `count` aur level reset hote hain?

[[code-tabs]]

Saare 5 versions achche numbers level by level banate hain. Ek level 1 length ke wo achche numbers rakhta hai jo `n` se zyaada nahi. Har ek ke baad `a` aur phir `b` likha jaata hai, aur har nateeja jo `n` se zyaada nahi, gina jaata hai aur agle level ke liye rakha jaata hai. Jab koi level khaali nikle, ginti print hoti hai.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain.

[[visual:good-numbers-dry-run]]

Pehle test me khaali number se 4 aur 7 milte hain, phir 4 se 44 aur 47. 7 se ya 2-digit numbers se kuch nahi ugta, to jawab 4 hai. Doosre test me 1 aur 2 milte hain, phir 11 aur 12; 21 pehle se 20 se bada hai, to jawab 4 hai. Teesre test me sirf 5 milta hai, kyunki 9, 7 se bada hai, aur jawab 1 hai.

Edge cases haath se:

- `n = 1`, digits 1 aur 2: sirf 1 ginta hai. Jawab 1.
- `n = 1`, digits 2 aur 3: kuch nahi ginta. Jawab 0.
- `n = 47`, digits 4 aur 7: 4, 7, 44 aur 47. Khud `n` achcha hai, jawab 4.
- `n = 999999999`, digits 8 aur 9: 1 se 9 digits wala har achcha number, 1022.
- `n = 100`, digits 1 aur 2: 1, 2, 11, 12, 21, 22. 3-digit number 111, 100 se upar hai. Jawab 6.

Phir chhote `n` par brute force ke against stress test:

```
for i in $(seq 1 200); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saari 200 files par dono match karte hain. Pehle digit wala shortcut 200 me se 192 files par alag aata hai: lagbhag har file me koi `n` hai jo `a` ya `b` se shuru hota hai. `int` wala version har chhote test par match karta hai, kyunki overflow ko 9-digit achche numbers chahiye. Sirf bade tests use pakadte hain: bade `n` ke 144 tests wali hamari file par, har digit pair ke saath `n` 2·10^8 se 10^9 tak, wo unme se 91 par galat tha.

> **Note:** Chhote random tests aisa overflow nahi pakad sakte jo sirf range ke upar ke paas hota hai. Hamesha maximum `n` par kuch tests jodo, har digit pair ke saath.

**Time complexity:** har test O(`n` tak ke achche numbers ki ginti), zyaada se zyaada 1022 numbers, har ek ke 2 bachche. To kul O(`t` · 2^10).

**Space complexity:** numbers ke 1 level ke liye O(512).

Dilchasp baatein:

- **Pehle property gino.** Har length ke 2^`L` achche numbers ka matlab 10^9 ke neeche sirf 1022. Isne counting problem ko listing problem bana diya.
- **Banao, dhoondho mat.** Achche numbers ko digit by digit ugaana sirf achche numbers dekhta hai, baaki 10^9 kabhi nahi.
- **`n` ke paar ugaana band.** `n` se upar ke number ke bachche sirf bade hote hain, to use turant chhod do.

Humne kaise test kiya:

- Brute force ne chhote `n` wale sainkdon tests check kiye.
- Jin tests me `n` `a` ya `b` se shuru hota hai, wo pehle digit wala shortcut pakadte hain.
- Jin tests me `n` khud achcha hai, ya achche number se 1 door, wo "inclusive" sira check karte hain.
- 10^9 ke paas `n` aur har digit pair wale tests `int` overflow pakadte hain.
- Bade `n` wale bahut saare tests brute force pakadte hain.

Aam galtiyan:

- Sirf `n` ka pehla digit dekhna.
- `10 · x + d` ko 32-bit `int` me rakhna.
- 1 se `n` tak chalna.
- `y < n` use karna, jo khud `n` kho deta hai.
- Tests ke beech ginti reset karna bhoolna.

Is chapter ke related problems: `digit-sum-steps-small` (ek aur digits problem jo ye poochh kar hal hoti hai ki digits kaise dikhte hain) aur `small-range-brute-pair` (jahan candidates ka set itna chhota hai ki sab try kar sakte hain).

Interview follow-ups:

- **Agar `n` 10^18 tak ho sakta ho to?** Tab 2^19 - 2 = 524286 tak achche numbers hain. 1 test ke liye unhe list karna ab bhi theek hai; bahut tests ke liye unhe ek baar list karo, sort karo, aur har `n` ka jawab binary search se do. 64-bit values use karo: 10^18 `long long` me fit hota hai, lekin 18-digit `x` ke liye `10 · x + d` nahi, to guna karne se pehle ruko.
- **Agar 0 un digits me se 1 ho to?** Number 0 se shuru nahi ho sakta, to pehla level sirf non-zero digit use kare; uske baad dono digits theek hain.
- **Agar 3 allowed digits hon to?** Wahi listing chalti hai, har length ke 3^`L` numbers ke saath: 10^9 ke neeche 3 + 9 + ... + 3^9 = 29523. Ab bhi chhota.
- **Agar badhte order me `k`-th achcha number chahiye to?** `k` ko binary me padho: 1 length ke achche numbers, order me, theek us length ke binary numbers hain jinme 0 ki jagah `a` aur 1 ki jagah `b` hai.

**Revision card:** 2 allowed digits ke saath length `L` ke 2^`L` achche numbers hote hain, to 10^9 ke neeche sirf 1022. Unhe level by level banao (`10 · x + d`), `n` se upar wala har number chhodo, baaki gino. `x` aur `y` ke liye 64-bit. Jaal: pehle digit wala shortcut (jab `n` `a` ya `b` se shuru ho tab fail), 9 digits par `int` overflow, 1 se `n` tak chalna.

**Jab kisi digit property wale numbers kam hon, to unhe saare numbers me mat dhoondho: unhe banao, aur jo banaya use gino.**
