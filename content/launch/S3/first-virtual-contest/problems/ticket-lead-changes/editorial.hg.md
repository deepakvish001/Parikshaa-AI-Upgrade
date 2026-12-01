## Samasya

**`t` din hain. Har din `A` aur `B` ke `n` letters ki string `s` 2 counters ki ticket sales ko order me batati hai. Har sale ke baad, jis counter ke strictly zyaada tickets hain wo lead karta hai; tie par koi naya aage nahi aata. Har sale ke baad kaun lead kar raha hai ye likho, ties chhod kar, aur print karo ki us list me 2 padosi kitni baar alag hain.**

```
Input:
3
6
AABBBA
5
BABAB
8
BBAAAABB

Output:
1
0
1
```

Pehle din `A` 3 sales tak lead karta hai, phir tie hota hai, aur phir `B` lead karta hai: 1 change. Doosre din `B` lead karta hai, tie, phir lead, tie, phir lead: leader kabhi nahi badalta, to 0. Teesre din pehle `B` lead karta hai, phir `A`: 1 change.

## Samasya samjho

**Statement padhna.** Ye set ki pehli problem hai, to ise minutes lagne chahiye, aadha ghanta nahi. Khatra sirf definition me hai. 3 phrases sab kuch tay karte hain: **strictly more**, **skipping ties**, aur **neighbours in that list differ**. Type karne se pehle har 1 ko dheere padho.

Kahaani: Pune ke ek mele me 2 ticket counters hain, `A` aur `B`. Har sale ek log me likhi jaati hai, har ticket ka 1 letter. Organiser jaanna chahta hai ki din bhar me lead kitni baar 1 counter se doosre par gayi. Kahaani ke bina: `A`s aur `B`s ki string par chalo, 2 totals rakho, aur strict leader ke badlaav gino.

Phrases, 1-1 karke:

- **"Strictly more".** Sale ke baad `A` tabhi lead karta hai jab `A` ne `B` se zyaada tickets beche hon. Barabar totals ka matlab us pal koi lead nahi karta.
- **"Skipping ties".** Tie list me likha hi nahi jaata. To tie khud kabhi change nahi ho sakta, aur wo purane leader ko mitata bhi nahi.
- **"Neighbours in that list differ".** List ki sabse pehli entry ke pehle koi padosi nahi. To din ki pehli lead change nahi hai. Change hamesha "`A` se `B`" ya "`B` se `A`" hota hai.
- **`t` din, sum of `n` ≤ 2·10^5.** Har din lagbhag O(`n`) me hona chahiye, aur har variable har din naye sire se shuru hona chahiye.

Chalo sample 1, din 1, `AABBBA`, ko haath se list me badalte hain:

| sale | letter | A | B | kaun lead karta hai |
| --- | --- | --- | --- | --- |
| 1 | A | 1 | 0 | A |
| 2 | A | 2 | 0 | A |
| 3 | B | 2 | 1 | A |
| 4 | B | 2 | 2 | tie, chhoda |
| 5 | B | 2 | 3 | B |
| 6 | A | 3 | 3 | tie, chhoda |

List `A A A B` hai. Sirf pair `A B` alag hai, to jawab 1 hai. Aakhri tie kuch nahi badalta.

Galat solutions ke peeche ki galat padhaai:

- Din ki pehli lead ko "kisi se nahi, `A` tak" change ginna.
- Har baar tie tootne ko ginna, chahe wahi counter lead waapas le.
- Naya din shuru hone par leader saaf karna bhool jaana.

> **Note:** Jab statement ek list ke zariye ginti define kare ("likho ..., phir gino ..."), to code se pehle 1 sample ke liye wo list haath se banao. Isme 1 minute lagta hai aur ye theek dikhata hai ki pehla element aur chhode gaye elements kya karte hain.

Hal ka dhaancha:

```
read t -> for each day: read n and s -> walk once, keep A minus B and the last leader -> print 1 number
```

## Hal tak pahuncho

> **Note:** Set A, problem A1. Suggested time: 8 minutes. Agar wo time khatam hone par bhi atke ho, to aage badho aur set ke baad lauto; hints sirf upsolve karte waqt padho. A1 wo problem hai jo tum pehli koshish me accepted chahte ho, kyunki har galat submission penalty time jodta hai.

Hume 2 alag totals ki zaroorat nahi. Sirf unka fark maayne rakhta hai. Maan lo `diff` = `A` ke beche tickets minus `B` ke beche tickets. Har `A` 1 jodta hai, har `B` 1 ghatata hai. Sale ke baad:

- `diff > 0` matlab `A` lead karta hai,
- `diff < 0` matlab `B` lead karta hai,
- `diff = 0` tie hai.

To statement wali list bas har sale ke baad `diff` ka sign hai, zeros hata kar.

**Example 1:** `AABBBA` → 1.

**Kyun ye example?** Ye tie par khatam hota hai. `diff` ki values 1, 2, 1, 0, −1, 0 hain. Zeros ke bina signs ki list `A A A B` hai. Aakhri tie `B` par hue switch ko undo nahi karta aur koi change nahi jodta.

**Example 2:** `BABAB` → 0.

**Kyun ye example?** Ye ties se bhara hai, phir bhi kuch nahi badalta. `diff` ki values −1, 0, −1, 0, −1 hain. List `B B B` hai. `B` do baar tie me lead khota hai, par har baar `B` hi phir aage nikalta hai. Jo program "tie toota" ginta hai wo yahan 2 print karega.

**Example 3:** `ABBAABBABA` → 3.

**Kyun ye example?** Yahan lead sach me jhoolti hai. `diff` ki values 1, 0, −1, 0, 1, 0, −1, 0, −1, 0 hain. List `A B A B B` hai, jisme 3 padosi alag hain. Aakhri hissa dekho: `B`, tie, phir `B`. Ye chautha change nahi hai.

**Example 4:** `B` → 0.

**Kyun ye example?** Isme leader hai par change nahi. List bas `B` hai. Pehli lead kabhi change nahi, to jawab 0 hai, 1 nahi.

Is problem ka ek kaam ka fact: har sale par `diff` theek 1 se badalta hai. Positive se negative jaane ke liye use 0 se guzarna padta hai. To leader ka change hamesha tie ke theek baad hota hai. Ulta sach nahi hai: tie ke baad wahi counter phir aage nikal sakta hai, jaise Example 2 me. Ties hi wo jagah hain jahan change *ho sakta* hai, par har tie change nahi.

Edge cases, kisi bhi code se pehle:

- `n = 1`: 1 leader, 0 changes.
- Saari sales 1 counter ki: wahi counter din bhar lead karta hai, 0 changes.
- Tie par khatam hone wala din: aakhri leader waisa hi rehta hai.
- Jawab kabhi `n / 2` se zyaada nahi, kyunki 2 changes ke beech kam se kam 2 sales hoti hain.

### Brute force

Statement ko shabd-ba-shabd follow karo. Sale `i` ke baad, pehle `i` letters me `A`s aur `B`s naye sire se gino. Leader likho, ya tie par chhodo. Aakhir me list ki har entry ko usse pehle wali entry se compare karo.

```
leaders = empty list
for i = 1 .. n:
    a = number of 'A' in s[1..i]
    b = number of 'B' in s[1..i]
    if a > b: append 'A' to leaders
    if b > a: append 'B' to leaders
changes = number of j >= 2 with leaders[j] != leaders[j - 1]
```

Ye saaf taur par sahi hai, kyunki ye khud statement hai. Par naye sire se ginne me sale `i` ke liye `i` steps lagte hain, to ek din lagbhag `n^2 / 2` steps leta hai. `n` = 2·10^5 ke liye ye 2·10^10 hai: bahut dheema. Ye version hum sirf chhote tests ke checker ke roop me rakhte hain.

### Optimal

2 chhote sudhaar ise linear bana dete hain.

Pehla, dobara ginne ke bajaye `diff` ko chalti value ki tarah rakho. 1 sale use 1 se badalti hai, to update O(1) ka hai.

Doosra, poori list store karne ki zaroorat nahi. Alag padosi ginne ke liye hume sirf ab tak likhi **aakhri entry** chahiye. Use `leader` kaho. Din ki pehli lead se pehle ye khaali hai; "abhi koi nahi" ke liye hum `-` likhte hain.

```
diff = 0, leader = '-', changes = 0
for each letter c in s:
    diff = diff + 1 if c == 'A' else diff - 1
    if diff == 0: continue              // a tie: skip, keep the old leader
    ahead = 'A' if diff > 0 else 'B'
    if leader != '-' and ahead != leader:
        changes = changes + 1
    leader = ahead
print changes
```

Ye statement jaisa hi kyun hai? Variable `leader` hamesha list me likhi aakhri entry hai. Tie par hum chhodte hain, bilkul statement ki tarah. Jab nayi entry `ahead` likhi jaati hai, use usse pehle wali entry se compare kiya jaata hai, jo `leader` hai. Check `leader != '-'` pakka karta hai ki pehli entry kisi se compare na ho. To `changes` alag padosiyon ko 1-1 karke ginta hai.

Chalo ise Example 3, `ABBAABBABA`, par chalate hain. `A` ke baad: `diff` = 1, `leader` `A` banta hai, koi change nahi (pehli entry). `B` ke baad: tie, chhodo. `B` ke baad: `diff` = −1, `ahead` = `B` jo `A` se alag hai, `changes` = 1. Tie. `A` ke baad: `diff` = 1, `A` jo `B` se alag hai, `changes` = 2. Tie. `B` ke baad: `diff` = −1, `changes` = 3. Tie. `B` ke baad: `diff` = −1 phir, `ahead` = `B` jo `leader` ke barabar hai, koi change nahi. Aakhir me tie. Jawab 3.

**Galat mod 1: pehli lead bhi change hai.** `leader = '-'` se shuru karke bas har baar `ahead != leader` ginna lubhaata hai. **Lekin ye galat jawab deta hai!** Pehla comparison `'A' != '-'` ya `'B' != '-'` hai, jo hamesha sach hai, to har din 1 extra milta hai. Sample 1 par ye 1, 0, 1 ki jagah 2, 1, 2 print karta hai. Statement list me padosi ginta hai, aur pehli entry ke pehle koi padosi nahi.

**Galat mod 2: toote ties gino.** Ek aur jaldi wala idea humare saabit kiye fact ka use karta hai: change sirf tie ke theek baad hota hai. To kyun na har wo sale gine jo `diff` ko 0 se kuch aur bana de? Kyunki fact sirf 1 taraf chalta hai. `B`, tie ke baad agli sale phir `B` ho sakti hai. `BABAB` par ye idea 2 ginta hai, par din bhar leader `B` hai. Tumhe yaad rakhna hai ki tie se pehle **kaun** lead kar raha tha, sirf ye nahi ki tie hua tha.

**Galat mod 3: raat bhar zinda leader.** C++ ya Java me `leader` ko ek baar, upar, dinon wale loop ke bahar declare karna aasaan hai. Tab din 2 din 1 ke aakhri leader ke saath shuru hota hai. Agar din 2 ka pehla leader doosra counter hai, to program ek aisa change ginta hai jo hua hi nahi. Ye bug chalaak hai: humare dono samples me har din usi counter se shuru hota hai jis par pichhla din khatam hua, to samples pass ho jaate hain. Humare hidden tests me 10^4 tak chhote din hain, aur wahan extra changes jaldi dikh jaate hain.

**Ek aur sahi tareeka.** Ties wala fact doosra solution deta hai. `diff` ka sign yaad rakho theek usse pehle jab wo aakhri baar 0 bana. Har baar jab `diff` 0 chhodta hai, naye sign ko yaad rakhe hue 1 se compare karo, aur alag ho to change gino. Ye humara hi loop hai, leader ki jagah ties ki taraf se dekha hua. Dono 1 pass hain aur dono sahi hain. Wo 1 chuno jo tum bina soche likh sako; contest me ye khoobsurti se zyaada keemti hai.

**Submit se pehle 2 minutes me kaise check karo.** Tumhare paas samples hain, aur wo pass hote hain. Ab apne 3 chhote inputs type karo: `A` aur `B` 2 din ki tarah (jawab 0 aur 0), `ABAB` (jawab 0), aur `ABBA` (jawab 1). Ye reset, lead waapas dene wala tie, aur asli switch cover karte hain. Pehle expected jawab likhna aur phir program chalana wo aadat hai jo A1 aur A2 par penalties bachati hai.

> **Note:** Har per-test variable ko tests wale loop ke andar declare karo. Tab har test ke liye nayi value apne aap milti hai, aur tumhe reset karne waali cheezon ki list yaad nahi rakhni padti.

**C++.** `n` aur `s` ko `cin >> n >> s` se padho. Har number `int` me fit hota hai: `diff` −2·10^5 aur 2·10^5 ke beech rehta hai, aur jawab zyaada se zyaada 10^5 hai. Din wale loop ke andar `char leader = '-'` use karo. Saare jawab 1 `string` me jama karo aur ek baar print karo.

**Java.** String ko `next()` se padho aur `toCharArray()` call karo. Characters ko `'A'` se compare karo, string `"A"` se nahi: `s[i] == 'A'` 2 `char` values compare karta hai, jo sahi hai. `BufferedReader` aur output ke liye 1 `StringBuilder` use karo; 10^4 dinon ke saath `System.out.println` se line-by-line print karna zaroorat se zyaada dheema hai.

**Python.** Saare tokens ek saath `sys.stdin.buffer.read().split()` se padho. String bytes me aati hai; humara reference use characters ki list me decode karta hai, to `s[i] == "A"` 2 strings compare karta hai. Byte value ko `"A"` se compare karna hamesha false hai, aur tab har sale `B` jaisi dikhti hai.

## Code likho

Type karne se pehle check karo:

- Kya **har** din ki shuruaat me `leader` `-` set hai?
- Kya tie `leader` ko chhue bina `continue` karta hai?
- Kya change sirf tab gina jaata hai jab `leader` `-` nahi?
- Kya `leader` comparison ke baad update hota hai, pehle nahi?

[[code-tabs]]

Saare 5 versions ek hi loop hain. Har sale `diff` ko 1 se badalti hai. Tie par loop agli sale par chala jaata hai. Warna jo counter aage hai use aakhri leader se compare kiya jaata hai, aur change tabhi gina jaata hai jab pehle koi leader tha aur wo doosra counter tha. Har din output me 1 number jodta hai, aur output ek baar print hota hai.

## Jaancho aur seekho

Chalo Python version ko sample 2 par dekhte hain: `ABBAABBABA`, phir `B`.

[[visual:lead-dry-run]]

Din 1 par leader 5 baar likha jaata hai: `A`, `B`, `A`, `B`, `B`. Counter `changes` 0, 1, 2, 3, 3 jaata hai: aakhri `B` tie ke baad aata hai par `B` ko pehle se leader paata hai. Din 2 par akeli sale `B` ko leader banati hai, aur pehle koi leader nahi tha, to kuch nahi gina jaata. Jawab 3 aur 0 hain.

Edge cases haath se:

- `A`: `leader` `A` banta hai, `changes` 0 rehta hai. Sahi.
- `ABAB`: `A`, tie, `A`, tie. 0 changes.
- `AAAAAA`: din bhar `A`, 0 changes.
- 2 din `AB` aur `BA`: har din 0 print karta hai, aur ye sirf naye `leader` se milta hai.

Phir brute force ke khilaaf stress test:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Chhote tests me 1 se 12 sales ke 6 tak din hote hain. Humara solution saare 300 par match hua. "Pehli lead ginti hai" wala version har 1 par alag tha, aur "toote ties" wala lagbhag aadhe par.

> **Note:** Jis stress test me har input me sirf 1 test case ho, wo missing reset kabhi nahi pakad sakta. Generator ko 1 input me kai din daalne do, jaise humara karta hai, aur reset bug kuch seeds me hi dikh jaata hai.

**Time complexity:** har din O(`n`), kul O(sum of `n`): 1 pass, har sale par O(1) kaam.

**Space complexity:** string ke liye O(`n`); ginti ko khud sirf 3 variables chahiye.

Dilchasp baatein:

- **2 totals nahi, fark rakho.** Sirf `A − B` ka sign maayne rakhta hai, aur wo har sale par theek 1 se badalta hai.
- **Change ko tie chahiye, par tie change nahi.** Leader sirf tie ke zariye badal sakta hai, phir bhi wahi counter lead waapas jeet sakta hai.
- **List nahi, aakhri entry store karo.** Jo list tum bana rahe ho usme alag padosi ginne ke liye pichhli entry hi kaafi hai.

Humne kaise test kiya:

- Brute force chhote dinon par totals naye sire se ginta hai.
- `BABAB` jaise din "har toota tie gino" pakadte hain.
- Kam se kam 1 lead wala har din "pehli lead ginti hai" pakadta hai.
- Alag pehle leaders wale 10^4 tak chhote din missing reset pakadte hain.
- 2·10^5 sales ke lambe din speed aur bade jawab check karte hain.

Aam galtiyan:

- Din ki pehli lead ginna.
- Tie ko, ya har toote tie ko, change ginna.
- `>` ki jagah `>=` use karna, jisse tie `A` ko lead de deta hai.
- `leader` ko dinon wale loop ke bahar declare karna.

Live contest me yahan penalty dilane wali sabse sambhavit galti missing reset hai: samples pass hote hain, tum 4 minutes me submit karte ho, aur kai dinon wale hidden test par verdict wrong answer aata hai. Ye check karne ke 10 seconds ki har variable din wale loop ke andar declare hai, 10 minutes ki penalty bachate hain.

Is chapter ki related problems: `double-letter-trim` (string par ek aur walk jahan padosi ginti tay karte hain) aur, statements padhne wale chapter se, `many-tests-light-reset` (test cases ke beech state reset karna).

Interview follow-ups:

- **Agar 3 counters hon?** 3 totals aur aakhri leader rakho. Har sale ke baad counter tabhi lead karta hai jab wo baaki dono se strictly upar ho; warna chhodo. 3 counters ke saath change ko teeno 3 ka exact tie nahi chahiye, to `diff` wala shortcut chala jaata hai, par loop wahi hai.
- **Agar tie ko apni alag state ginna ho?** Tab ties ke liye list me `T` likho aur alag padosi gino. Code chhota ho jaata hai: koi `continue` nahi, aur `leader` 3 values leta hai.
- **Agar log bahut bada ho aur har baar 1 sale karke aaye?** Humara loop pehle se har letter ek baar padhta hai aur 3 numbers rakhta hai, to ye string store kiye bina kisi bhi length ki stream par chalta hai.
- **Agar ye bhi chahiye ki 1 counter sabse lamba kitni der lead me raha?** Aakhri change ka sale index yaad rakho, aur jab change ho, khatam hui lead ki length ko ab tak ke best se compare karo. Din khatam hone par jo lead abhi chal rahi hai use mat bhoolo.

**Revision card:** `diff = A − B` rakho; `diff = 0` par chhodo; warna aage wale counter ko aakhri leader se compare karo, aur change tabhi gino jab pehle koi leader tha aur wo doosra counter tha. Jaal: pehli lead ginna, har toota tie ginna (`BABAB` me 0 changes hain), aur dinon ke beech reset na hua leader.

**Statement jo list batata hai wo likho, sirf uski aakhri entry rakho, aur har din "koi nahi" se shuru karo.**
