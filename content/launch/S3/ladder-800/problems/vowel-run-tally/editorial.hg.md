## Samasya

**`t` words me se har ek ke liye paas-paas khade vowels ke blocks gino (sirf `a`, `e`, `i`, `o` aur `u` vowels hain) aur sabse lambe block ki length nikaalo. Har word ke liye dono numbers 1 line par print karo.**

```
Input:
4
rhythm
education
beautiful
queue

Output:
0 0
4 2
3 3
1 4
```

`rhythm` me koi vowel hai hi nahi, kyunki `y` yahan nahi ginta: 0 blocks, sabse lamba 0. `education` blocks `e`, `u`, `a` aur `io` me batta hai: 4 blocks, aur sabse lambe me 2 letters hain. `beautiful` me `eau`, `i` aur `u` hain. `queue` me `q` ke baad 4 vowels ka 1 block hai.

## Samasya samjho

Apne shabdon me: hum word ko baayein se daayein padhte hain aur har vowel par nishaan lagate hain. Ek doosre ko chhoote vowels 1 group banate hain, aur group pehle consonant par ya word ke end par khatam hota hai. Har word ke liye hum 2 baatein batate hain: kitne groups hain, aur sabse lamba group kitna lamba hai.

Jo phrases maayne rakhte hain:

- **"Vowels sirf `a`, `e`, `i`, `o` aur `u` hain; letter `y` yahan vowel nahi hai."** English class me `y` kabhi-kabhi vowel hota hai. Yahan nahi, aur sample 1 ise `rhythm` se check karta hai.
- **"aur lamba nahi kiya ja sakta".** Block ek maximal run hai. `queue` me letters `ueue` 4 ka 1 block hain, na 1 ke 4 blocks aur na 2 ke 2 blocks. Block utna lamba hai jitni door vowels jaate hain.
- **"`t` words" aur "kul length zyaada se zyaada `2 · 10^5`".** Bahut saare chhote words, ya 1 bahut bada word, ya beech me kuch bhi. Har letter ko kuch baar dekh sakte hain, par 1 word par hamara kaam uski length se tez nahi badhna chahiye.
- **"Bina vowels wale word me 0 blocks hain, aur uske sabse lambe block ki length 0 hai".** Statement batata hai ki kuch na milne par kya print karna hai: `0 0`, na khaali line aur na `-1`.

Chalo ye bhi tay kar lein ki word ke kinaaron par "block" ka matlab kya hai. Block pehle letter se shuru ho sakta hai, jaise `education` ka `e`, aur aakhri letter par khatam ho sakta hai, jaise `queue` me `ueue`. Dono normal blocks hain. Pehle letter se "pehle" wala letter hota hi nahi, aur aakhri letter ke "baad" wala letter bhi nahi; statement kehta hai "agar hain", to ye kinaare block ko ginne se nahi rokte.

### Statement me clue

Topic tag ke bina, clue shabdon **"paas-paas khade"** aur **"aur lamba nahi kiya ja sakta"** me hai. Jab bhi statement ek jaisi ya milti-julti cheezon ke saath-saath khade groups ki baat kare, tool hai **run scan**: baayein se daayein ek baar chalo aur jis run me abhi ho uska ek counter rakho. Consonant run todta hai. Vowel use badhata hai.

Doosra clue hai **"`t` words"**, har line par 1, kul length par limit ke saath. Ye Codeforces ka multi-test shape hai. Ye hume 2 baatein batata hai. Pehli, solution kul length me linear hona chahiye, to koi word baar-baar scan nahi ho sakta. Doosri, hamara har counter 1 word ka hai, aur agla word saaf slate se shuru hona chahiye. Ye doosri baat hi is problem ki poori mushkil hai.

> **Note:** "paas-paas khade", "consecutive", "lagaatar" aur "aur lamba nahi kiya ja sakta" wo shabd hain jo 1 current-run counter wale run scan ki taraf ishaara karte hain.

## Hal tak pahuncho

Hum 4 chhote examples haath se karte hain. Har ek 1 rule ko dikhane ke liye chuna gaya hai.

**Example 1:** `education`.

**Kyun ye example?** Isme length 1 aur 2 ke blocks hain, bilkul pehle letter par ek block hai, aur unke beech consonants hain. Chalo chalte hain: `e` vowel hai, run 0 tha, to naya block shuru; run = 1, blocks = 1, longest = 1. `d` consonant hai: run = 0. `u`: naya block; run = 1, blocks = 2. `c`: run = 0. `a`: naya block, blocks = 3. `t`: run = 0. `i`: naya block, blocks = 4, run = 1. `o`: abhi bhi vowel, to run 2 tak badhta hai, aur longest 2 ho jaata hai; naya block nahi, kyunki run 0 nahi tha. `n`: run = 0. Result: `4 2`.

Is walk me chhupa rule: **naya block theek tab shuru hota hai jab run 0 ho aur hume vowel dikhe.** Hume pichhla letter kabhi wapas nahi dekhna padta; run counter hamare liye use yaad rakhta hai.

**Example 2:** `banana`.

**Kyun ye example?** Aakhri block, final `a`, word ko khatam karta hai. Uske baad koi consonant nahi. Agar hamara code block sirf consonant aane par khatam karta hai, to ye block kabhi khatam nahi hota. Example 1 wale rule ke saath ye problem nahi: hum block ko uski shuruaat par ginte hain, aur har vowel par sabse lamba run update karte hain. To `banana` deta hai 3 blocks, longest 1, aur end me kuch nahi khota.

**Example 3:** akela word `a`.

**Kyun ye example?** Ye vowel wala sabse chhota word hai. Block pehle letter par shuru hota hai aur aakhri letter par khatam, jo wahi letter hai. Jawab `1 1` hai. Jo program blocks sirf consonants par band karta hai wo yahan `0 0` print karta hai.

**Example 4:** 2 words, `idea` aur phir `oak`.

**Kyun ye example?** Ye wo case hai jisse samples bachte hain. `idea` block `ea` par khatam hota hai, to `idea` khatam karne par run counter 2 hai. `oak` vowel `o` se shuru hota hai. Agar words ke beech run counter wapas 0 nahi kiya gaya, to `oak` ka `o` 2 ka run dekhta hai, sochta hai ki wo `idea` ka block `ea` aage badha raha hai, aur naya block shuru nahi karta. Usse bhi bura, run 3 tak badhta hai, phir `a` ke saath 4, to `oak` ka sabse lamba block 4 nikalta hai. `oak` ka sahi jawab `1 2` hai: 1 block, `oa`, length 2 ka. Bache hue run ke saath hum `0 4` print karte.

To har word ke liye plan:

```
run = 0, blocks = 0, longest = 0       (for EVERY word)
for each letter c:
    if c is a vowel:
        run = run + 1
        if run == 1: blocks = blocks + 1
        longest = max(longest, run)
    else:
        run = 0
print blocks, longest
```

### Brute force

Brute force running counter nahi rakhta. Wo har wo jagah dhoondhta hai jahan block shuru hota hai: position `i` par aisa vowel ki `i` pehli position ho, ya `i - 1` wala letter vowel na ho. Wahan se wo daayein chalta hai jab tak letters vowels hain, aur length store karta hai.

```
lengths = empty list
for i in 0 .. |s| - 1:
    if s[i] is a vowel and (i == 0 or s[i - 1] is not a vowel):
        j = i
        while j < |s| and s[j] is a vowel: j = j + 1
        add j - i to lengths
print size of lengths, max of lengths (0 if empty)
```

Ye sahi hai kyunki ye block ki definition ko theek follow karta hai: block wahan shuru hota hai jahan usse pehle wala letter vowel nahi, aur wahan khatam hota hai jahan vowels ruk jaate hain. Har letter zyaada se zyaada do baar dekha jaata hai, ek baar bahar wale loop se aur ek baar 1 block ke andar, to ye tez bhi hai. Par ye lengths ki list rakhta hai, aur isme 2 loops hain jahan 1 kaafi hai. Hamare liye zyaada zaroori baat, isme koi counter nahi jo words ke paar jeeta ho: `lengths` har word ke liye nayi list hai. Isse ye stress test ke liye achha judge banta hai.

### Optimal

Optimal solution upar wala plan hai. Chalo prove karte hain ki ye sahi ginta hai.

**Daava:** kisi bhi pal, `run` current position ke theek baayein khade vowels ki ginti ke barabar hai, current letter samet, beech me bina consonant ke.

- Word ki shuruaat me baayein kuch nahi, to `run = 0` sahi hai.
- Vowel us stretch ko 1 se badhata hai, to `run + 1` sahi hai.
- Consonant stretch khatam karta hai, to `run = 0` sahi hai.

Daave se, vowel ke baad `run == 1` ka matlab hai "is vowel se pehle wala letter vowel nahi, ya isse pehle koi letter hai hi nahi". Ye theek block start ki definition hai. To `blocks` block starts ginta hai, jo blocks ki ginti hai. Aur har block apne aakhri vowel par poori length tak pahunchta hai, jahan `run` us length ke barabar hai, to `longest = max(longest, run)` har block ki poori length dekhta hai.

Proof ke pehle bullet me 1 shart chhupi hai: **word ki shuruaat me `run = 0`.** Agar code ise chhod de, to pehla bullet galat hai, aur word ke pehle block ke liye poora proof gir jaata hai. Ye style ki detail nahi. Ye proof ka pehla kadam hai.

**Lalchane wala galat mod.** C++ me bahut log apne counters program ke upar ek baar, globals ki tarah, declare karte hain, kyunki template me globals ki jagah hoti hai. Tab loop aisa dikhta hai:

```
int cur = 0;            // global, set once
...
while (t--) {
    cin >> s;
    int blocks = 0, best = 0;
    for (char c : s) { ... cur++ or cur = 0 ... }
}
```

`blocks` aur `best` theek hain: wo loop ke andar jeete hain. Par `cur` sirf consonant aane par 0 hota hai. Tum sample 1 chalate ho: `rhythm` `m` par khatam, `education` `n` par, `beautiful` `l` par, aur `queue` aakhri word hai. Tum sample 2 chalate ho: `a` vowel par khatam hota hai, par agla word `banana` `b` se shuru hota hai, jo kisi vowel se pehle `cur` reset kar deta hai; `banana` `a` par khatam, aur agla word `cooperation` `c` se shuru. Dono samples pass. **Lekin ye galat jawab deta hai!** `idea` ke baad `oak` par ye `oak` ke liye `1 2` ki jagah `0 4` print karta hai, bilkul jaise Example 4 ne dikhaya. Hidden tests me words ke bahut saare aise pairs hain jahan 1 vowel par khatam aur agla vowel se shuru hota hai.

Yahi kahani Java me `static int best` field ke saath dohraati hai. Wo ek baar set hota hai, jab class load hoti hai. Loop ke andar `blocks` aur `cur` local aur taaze hain, par `best` ab tak dekha sabse bada run rakhta hai. Dono samples me sabse lamba block 1 word se agle tak kabhi chhota nahi hota: sample 1 me 0, 2, 3, 4, aur sample 2 me 1, 1, 2. To bug dikhta hi nahi. Ise `aaaa` aur phir `ab` do, aur ye `ab` ke liye `1 4` print karta hai.

> **Note:** Jo variable 1 test case ka hai, use test-case loop ke andar declare karo. Tab language khud use tumhare liye wapas set karti hai, aur tum bhool nahi sakte.

## Code likho

Typing se pehle statement se ek checklist:

- Kya `run`, `blocks` aur `longest` words wale loop ke andar declare hain, taaki har word 0 se shuru ho?
- Kya vowel test theek `a`, `e`, `i`, `o` aur `u` hai, `y` ke bina?
- Kya block shuruaat par gina jaata hai, taaki word ke end wala block na khoye?
- Kya bina vowels wale word ka jawab `0 0` hai?
- Kya hum har word ki 1 line print karte hain, 2 numbers ke beech 1 space ke saath?

Input ke liye, C++ har word `cin >> s` se padhta hai, jo line breaks hamare liye skip karta hai. Java har line `BufferedReader.readLine()` se padhta hai; word `2 · 10^5` letters lamba ho sakta hai, aur `readLine` ise bina dikkat sambhalta hai. Python saare tokens ek saath `sys.stdin.read().split()` se padhta hai. Saare versions output 1 string me banate hain aur ek baar print karte hain.

[[code-tabs]]

Saare 5 versions me, 3 counters word padhne ke theek baad wali line par declare hain. Wahi position fix hai. C me, jisme string type nahi, word `2 · 10^5 + 5` characters ke 1 bade buffer me jaata hai jo har word ke liye dobara use hota hai; buffer dobara use hota hai, par counters nahi.

## Jaancho aur seekho

Chalo code ko sample 2 par chalta dekhte hain: `a`, `banana` aur `cooperation`.

[[visual:vowel-run-dry-run]]

`a` position 1 par block 1 shuru karta hai, aur word khatam: `1 1`. `banana` me positions 2, 4 aur 6 ke vowels har ek naya block shuru karte hain, kyunki har ek se pehle consonant khada hai: `3 1`. `cooperation` me blocks positions 2, 5, 7 aur 9 par shuru hote hain; `oo` aur `io` ki length 2 hai: `4 2`. Har word ke baad counters phir 0 se shuru hote hain.

Ab wo tests jo samples chhod dete hain. Har ek 1 galti par nishana:

- `idea` phir `oak`: expected output `2 2` aur `1 2` hai. Global-run program doosri line ke liye `0 4` print karta hai.
- `aaaa`, `ab`, `b`: expected output `1 4`, `1 1` aur `0 0` hai. Static-best program `1 4`, `1 4` aur `0 4` print karta hai.
- `u`, `o`, `i`, `e`: 1 vowel ke 4 words, har ek vowel par khatam aur vowel se shuru. Expected jawab 4 baar `1 1` hai.
- `abababa`: dono kinaaron par vowels; `4 1`.
- `yoyoyo`: `y` vowels ke beech baithkar unhe alag karta hai; `3 1`.
- `2 · 10^5` letters ka 1 word, aur 1 letter ke `10^4` words. Ye speed aur output size check karte hain.

Phir stress test: bahut saari chhoti random word lists par brute force vs hamara solution, jahan lagbhag aadhe letters vowels hain, to words ke kinaaron par blocks bahut aam hain.

```
for i in $(seq 1 300); do
  echo "$i 50 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./sol < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Saare 300 rounds match hue. Global-run program ko `./sol` banane par loop pehle hi seed par ruk gaya: 50 random words ki list me lagbhag har baar koi word vowel par khatam hota hai aur agla vowel se shuru.

**Time complexity:** har word O(|s|), poore input ke liye O(kul length): har letter ek baar dekha jaata hai.

**Space complexity:** word ke alawa O(1): 3 counters.

Dilchasp baatein:

- **Block ko uski shuruaat par gino, end par nahi.** Shuruaat vowel par dikhti hai; end word ka end ho sakta hai, jahan use batane koi letter nahi aata.
- **Current-run counter peeche dekhne ki jagah leta hai.** Hum `s[i - 1]` kabhi test nahi karte, to pehle letter par index `-1` ki chinta nahi.
- **Samples random nahi hain.** Dono samples me koi word vowel par khatam hokar vowel se shuru hone wale word se pehle nahi aata, aur sabse lamba block kabhi chhota nahi hota. Isiliye dono reset bugs unhe pass kar lete hain.

Aam galtiyan:

- Run counter ko words wale loop ke bahar declare karna.
- Longest-run counter ko global ya `static` field banana.
- Block sirf consonant aane par khatam karna, jisse aakhri block kho jaata hai.
- `y` ko vowel maanna.
- Bina vowels wale word ke liye kuch nahi, ya `-1`, print karna.

Ye problem jo trap sikhata hai: **test cases ke beech reset na hone wala counter.** Jo variable 1 word ka hai, jaise current run ya best run, wo pichhle word ki value rakhe rehta hai. Ye tabhi maayne rakhta hai jab pichhla word kuch peeche chhode, jaise aakhri vowel ya bada best, to samples aksar pass ho jaate hain aur hidden tests WA ke saath fail hote hain. Har submit se pehle apne loop body ka har variable dekho aur poocho: kya ye test-case loop ke andar paida hota hai? Agar nahi, to loop me sabse pehle use wapas 0 karo, ya behtar, uska declaration wahan le jao.

> **Note:** C++ aur Java me global ya `static` variable sirf ek baar set hota hai, jab program shuru hota hai. Test-case loop `t` baar chalta hai, par uske bahar ki declaration line ek baar chalti hai.

Related problems: is chapter me `neighbour-equal-count` (padosiyon par ek aur baayein-se-daayein scan, jahan har test ke liye counter taaza shuru hona chahiye) aur CP statements padhne wale chapter me `many-tests-light-reset` (bade array ke saath wahi reset trap).

Interview follow-ups:

- **Agar `y` tab vowel gina jaaye jab wo kisi aur vowel ke paas na ho?** Tab scan se pehle `y` ko uske 2 padosiyon se tay karo, har letter ko ek chhote array me vowel ya nahi mark karo, aur marks par wahi scan chalao.
- **Agar hume wo position chahiye jahan sabse lamba block shuru hota hai?** Jab bhi `run`, `longest` se bada ho, `i - run + 1` store karo. `>` use karo, `>=` nahi, taaki pehla sabse lamba block jeete.
- **Agar word ek gol ghere me likha ho, taaki aakhri letter pehle ko chhoye?** Agar poora word vowels hai, to length `|s|` ka 1 block hai. Warna word ko ghumao taaki wo consonant ke theek baad shuru ho, aur wahi scan chalao.
- **Agar hume theek `k` length wale blocks ginne hon?** Block shuru hote waqt ye tay nahi kar sakte, kyunki uski length abhi pata nahi. To hum block ka end bhi sambhalte hain: jab consonant aaye aur `run` `k` tha, 1 jodo, aur loop ke baad word ko khatam karne wale block ke liye `run` ek baar aur check karo. Theek yahi jagah hai jahan "khoya aakhri block" bug wapas aata hai, to loop ke baad wala check optional nahi.
- **Agar `q` sawaal hon, har ek word ke position `l` se position `r` tak ke hisse ke baare me?** Tab `q` bada hone par har sawaal ka 1 scan bahut slow hai. Hum pehle har block start mark karenge aur block starts ke prefix counts rakhenge, aur baayein border `l` se kate block ka dhyaan rakhenge.

**Har per-test counter ko test-case loop ke andar declare karo, aur block ko uski shuruaat par gino: tab na word ke end ka vowel aur na usse pehle wala word tumhe bevakoof bana sakta hai.**
