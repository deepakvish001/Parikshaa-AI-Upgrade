## Samasya

**Spaces, digits aur punctuation wali `m` lines ka bhaashan diya hai; word letters ka sabse lamba run hai, bina case ke gina jaata hai. Sabse zyada bola gaya word chhote letters me uski ginti ke saath print karo (tie par sabse chhota word), aur phir alag words ki ginti.**

```
Input:
2
The bus, the TRAIN and the
bus-stop!

Output:
the 3
5
```

Words, order me, hain `the`, `bus`, `the`, `train`, `and`, `the`, `bus`, `stop`. `The`, `the` aur `the` ek hi word hai, 3 baar bola gaya. `bus` ke baad ka comma aur `bus-stop!` ka dash sirf words ko alag karte hain. 5 alag words hain `the`, `bus`, `train`, `and` aur `stop`.

## Samasya samjho

Task ke **3 hisse** hain, aur har ek ka apna jaal hai.

- **Kaatna:** har line ko words me badlo. Word letters ka sabse lamba run hai. Baaki kuch bhi use khatam karta hai: space, digit, comma, dash, apostrophe, line ka ant.
- **Ginna:** har word gino, capital aur chhote letters ko ek jaisa maan kar.
- **Chunna:** sabse badi ginti dhoondho; us ginti wale words me se dictionary order me sabse chhota lo. Ye bhi batao ki kitne alag words hain.

Kaatne ka niyam "spaces par todo" se zyada sakht hai. Sample 3 ki line `I said: I-I-I... mic test, I SAID it!` dekho:

| line ka tukda | usse mile words |
|---|---|
| `I` | i |
| `said:` | said |
| `I-I-I...` | i, i, i |
| `mic` | mic |
| `test,` | test |
| `I` | i |
| `SAID` | said |
| `it!` | it |

To `i` 5 baar bola gaya. Agar hum sirf spaces par kaatein, to `I-I-I...` 1 ajeeb word hota, `said:` aur `SAID` 2 aur, aur jawab galat hota.

**Apostrophe aur digits ka kya?** Wo letters nahi hain, to wo bhi words ko alag karte hain. `Lakshman's` `lakshman` aur `s` deta hai, aur `abc123def` `abc` aur `def` deta hai. English ke liye ye ajeeb lag sakta hai, par ye statement ka niyam hai, aur ye word ki definition ko 1 line me rakhta hai: sirf letters.

> **Note:** Interview me "words gino" kabhi poora task nahi hota. Poochho: word kya hai (sirf letters? digits? apostrophes?), kya case maayne rakhta hai, aur ties kaise tootte hain? Jawab code badalte hain, aur yahan statement ye 3 tay karta hai.

Hal ka dhaancha, hal jaane se pehle:

```
read m -> for each line: read it whole -> cut into runs of letters -> lower them -> count in a map -> pick the best -> print 2 lines
```

### Input ke sawaal

- Bhaashan kaise diya hai? **Pehli line ke baad `m` lines ki tarah.** Line me spaces ho sakte hain, to hum poori lines padhte hain: C++ me `getline`, Java me `readLine`, Python aur JavaScript me input ko `\n` par todna.
- Kya line khaali ho sakti hai? **Haan.** Wo phir bhi `m` lines me se 1 hai, aur koi word nahi jodti.
- Kaun se characters aa sakte hain? **32 se 126 code wala koi bhi character:** letters, digits, spaces aur punctuation. Koi tab nahi aur English ke bahar ka koi letter nahi.
- Bhaashan kitna lamba? **Kul zyada se zyada `8 · 10^5` characters,** aur 1 line me zyada se zyada `10^5`.
- Kya hamesha koi word hai? **Haan,** bhaashan me kam se kam 1 letter hai.

### Output ke sawaal

- Pehli line par kya hai? **Sabse zyada bola gaya word chhote letters me, ek space, aur uski ginti.**
- Agar kai words ki ginti sabse badi aur barabar ho? **Unme dictionary order me sabse chhota print karo,** pehle bola gaya nahi.
- Doosri line par kya hai? **Alag words ki ginti,** `The` aur `the` ko 1 ginte hue.
- Ginti kitni badi ho sakti hai? Zyada se zyada lagbhag `4 · 10^5` (1 separator ke saath 1-letter word, `8 · 10^5` characters par), to `int` kaafi hai.
- Jawab wala word kitna lamba ho sakta hai? `10^5` letters tak, bina tooti poori line. Map ki keys asli strings honi chahiye, chhote fixed arrays nahi.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch bhaashan haath se hal karte hain.

**Example 1:** Sample 1, `The bus, the TRAIN and the` / `bus-stop!` → `the 3`, `5`.

**Kyun ye example?** Isme ek hi word 2 case me hai (`The`, `the`), word se chipka comma, capitals me word, aur `bus-stop` ke andar dash. Isme ek word line ke ant par bhi khatam hota hai (line 1 ke ant par `the`), jo check karta hai ki line ka aakhri word gina jaaye.

**Example 2:** Sample 2, `Sita sita 2024 RAM,` / (khaali line) / `ram! Lakshman's` → `ram 2`, `4`.

**Kyun ye example?** Ye tie wala case hai: `sita` aur `ram` dono 2 baar bole gaye, aur bhaashan me `sita` pehle aata hai, par `ram` dictionary order me chhota hai, to `ram` jeetta hai. Isme khaali line, ek number jo word nahi, aur ek apostrophe bhi hai jo `Lakshman's` ko todta hai.

**Example 3:** Sample 3, `I said: I-I-I... mic test, I SAID it!` → `i 5`, `5`.

**Kyun ye example?** Ye dikhata hai ki 1-letter word bhi ginta hai, aur letters ke beech dashes aur dots alag words banate hain. Jo program sirf spaces par todta hai wo `I-I-I...` ko 1 tukda dekhta hai.

**Example 4:** `be bee be bee` → `be 2`, `2`.

**Kyun ye example?** Aisa tie jahan 1 word doosre ka prefix hai. Dictionary order me prefix pehle aata hai, to `be` < `bee`. Har built-in string comparison yahi karta hai.

Chalo Example 1 ki line 1 ke index 0 se shuru karke haath se kaatte hain. Hum letters ka abhi ka run rakhte hain, aur jab koi non-letter aata hai, run ko gin lete hain (agar wo khaali nahi) aur naya shuru karte hain:

- `T`, `h`, `e`: letters; run `the` hai (hum har letter ko chalte chalte chhota karte hain).
- space: run `the` khatam. Ginti: `the` → 1.
- `b`, `u`, `s`: run `bus` hai.
- `,`: run khatam. `bus` → 1.
- space: khatam karne ko kuch nahi, run khaali hai.
- `t`, `h`, `e`, space: `the` → 2.
- `T`, `R`, `A`, `I`, `N`, space: `train` → 1.
- `a`, `n`, `d`, space: `and` → 1.
- `t`, `h`, `e`, phir **line ka ant**: `the` → 3.

Line 2: `-` par `bus` → 2, phir `!` par `stop` → 1.

Ginti hai `the 3`, `bus 2`, `train 1`, `and 1`, `stop 1`. Sabse badi 3 hai, sirf `the` ki. 5 alag words hain.

Observations:

- **Word pehle non-letter par ya line ke ant par khatam hota hai.** Line ka ant bhoolna aasaan hai, kyunki koi character use mark nahi karta. Walk se pehle har line ke ant me ek space jodna aakhri word ko muft me band kar deta hai.
- **Ginne se pehle ek baar case chhota karo.** Tab map sirf chhote letters dekhta hai, aur `The` aur `the` 1 entry me girte hain.
- **Alag words ki ginti bas map ka size hai.** Koi extra kaam nahi.
- **Tie ke niyam ko words ka asli comparison chahiye, pehli baar dikhne ka order nahi.** Jo map insertion order yaad rakhta hai wo pehle bola gaya word deta hai, jo yahan galat hai.

**Pehle ek galat mod.** Sabse jaldi wala code har line ko spaces par todta hai, har tukda chhota karta hai aur tukde ginta hai. Sample 1 par tukde hain `the`, `bus,`, `the`, `train`, `and`, `the`, `bus-stop!`. Output `the 3` aur `5` sahi nikalta hai, par sirf kismat se: usne jo 5 "alag words" gine wo `the`, `bus,`, `train`, `and` aur `bus-stop!` hain, aur asli words `bus` aur `stop` kabhi dikhe hi nahi. Sample 2 par kismat khatam. Tukde hain `sita`, `sita`, `2024`, `ram,`, `ram!` aur `lakshman's`, to `sita` 2 baar bola gaya jabki `ram,` aur `ram!` 2 alag tukde hain jo ek-ek baar bole gaye. **Par ye galat jawab deta hai!** Ye `sita 2` print karta hai, aur sahi jawab `ram 2` hai. **Seekh: jab word uske characters se define ho, characters se kaato. Spaces par todna ek shortcut hai jo tabhi chalta hai jab spaces hi akele separator hon.**

**Doosra galat mod.** Koi sahi ginta hai par winner aise chunta hai ki words ko us order me chalta hai jisme wo pehli baar bole gaye aur sabse badi ginti wala pehla rakh leta hai. Sample 2 par wo `sita` hai, 2 ke saath pehle bola gaya. **Par ye galat jawab deta hai!** Statement tie par sabse chhota word maangta hai, jo `ram` hai. **Seekh: tie ka niyam jawab ka hissa hai. Comparison theek waise likho jaisa statement kehta hai: badi ginti jeetti hai; barabar ginti par chhota word jeetta hai.**

### Brute force

Hash maps se pehle, ek natural tareeka `(word, count)` jodon ki list rakhna hai. Bhaashan ke har word ke liye list par chalo; agar word wahan hai, uski ginti me 1 jodo; agar nahi, to ant me jod `(word, 1)` jodo.

```
pairs = empty list
for each word w of the speech (cut and lowered):
    walk pairs; if some pair has word w: its count += 1
    else: append (w, 1)
best = the pair with the largest count, the smallest word on a tie
print best word and count, then len(pairs)
```

Ye saaf taur par sahi hai: har word apne jod me gina jaata hai, aur aakhri walk tie ka niyam lagata hai.

Ye kitna slow hai? Har word list par chalta hai, aur list me har alag word ki 1 entry hai. Agar lagbhag har word alag hai, to word number `i` lagbhag `i` entries par chalta hai. 5 ya 6 random letters ke lagbhag `1.3 · 10^5` words ke saath (jo `8 · 10^5` characters bhar dete hain), ye lagbhag `8 · 10^9` string comparisons hain. Agar zyadatar pehle letter par ruk bhi jaayein, phir bhi ye bahut zyada hai: hamara C++ version aise bhaashan par 1 second limit ke saamne 30 seconds se zyada chalta hai. Saare words ki list sort karke barabar padosiyon ke runs ginna tez hota, par har word ke liye list par chalna nahi.

Barbaadi kahan hai? Har lookup hazaaron aise words ke paas se guzarta hai jinka haath wale word se koi lena dena nahi. Hash map word ko hi use karke sahi entry par koodta hai.

### Optimal

**Step 1: poori lines padho.** `m` padho, phir `m` lines, har ek apne spaces ke saath poori string ki tarah. Khaali line theek hai; wo koi word nahi deti.

**Step 2: kaato aur chhota karo.** Line ko character by character chalo. Letter chhote roop me abhi ke word me judta hai. Koi bhi aur character abhi ke word ko band karta hai, agar wo khaali nahi: use gino aur saaf karo. Line ke ant par bhi abhi ka word band karo. (Hum line ke ant me 1 space jod dete hain taaki ye alag check ke bina ho jaaye.)

**Step 3: gino.** Word se ginti tak hash map: `count[w] += 1`.

**Step 4: chuno.** Map par ek baar chalo aur `best` aur `best_count` rakho. Ginti `c` wala word `w` best ko tab badalta hai jab `c > best_count`, ya jab `c == best_count` aur `w < best`. Map entries kis order me deta hai ye maayne nahi rakhta, kyunki ye niyam kisi bhi order se same winner chunta hai.

**Step 5: print.** Pehli line par `best best_count`, doosri par map ka size.

Chalo Example 2, `Sita sita 2024 RAM,` / (khaali) / `ram! Lakshman's`, chalate hain. Kaatna aur chhota karna deta hai `sita`, `sita`, `ram` (comma par), khaali line se kuch nahi, phir `ram`, `lakshman`, `s`. Digits `2024` kuch band nahi karte, kyunki space ke baad koi word khula nahi tha. Map hai `sita 2`, `ram 2`, `lakshman 1`, `s 1`. Ab chunaav, us order me jisme map bhara:

| entry | niyam | uske baad best |
|---|---|---|
| sita 2 | 2 > 0 | sita 2 |
| ram 2 | 2 = 2 aur ram < sita | ram 2 |
| lakshman 1 | 1 < 2 | ram 2 |
| s 1 | 1 < 2 | ram 2 |

Output `ram 2` aur `4` hai. Agar map `ram` pehle deta, to `sita` use nahi badalta (barabar ginti, bada word), aur jawab wahi hota.

**C++.**

```cpp
unordered_map<string, int> count;
string w;
for (int k = 0; k < m; k++) {
    if (!getline(cin, line)) line.clear();
    line += ' ';
    for (char ch : line) {
        if (isalpha((unsigned char)ch)) {
            w += (char)tolower((unsigned char)ch);
        } else if (!w.empty()) {
            count[w]++;
            w.clear();
        }
    }
}
string best;
int bestCount = 0;
for (const auto& kv : count) {
    if (kv.second > bestCount || (kv.second == bestCount && kv.first < best)) {
        best = kv.first;
        bestCount = kv.second;
    }
}
```

`getline` poori line padhta hai, spaces samet. Pehli line, `m`, bhi `getline` se padhi jaati hai aur `stoi` se badli jaati hai, to pehli bhaashan line ke liye koi newline peeche nahi chhutti. `isalpha` aur `tolower` `int` lete hain; `char` ko pehle `unsigned char` me cast karna safe aadat hai, kyunki unhe diya gaya negative `char` undefined behaviour hai (32 se 126 codes ke saath ye ho nahi sakta, par aadat ki koi keemat nahi). `count[w]++` pehli baar entry 0 ke saath banata hai aur phir 1 jodta hai.

**Java.**

```java
HashMap<String, Integer> count = new HashMap<>();
StringBuilder w = new StringBuilder();
for (int k = 0; k < m; k++) {
    String line = in.nextLine() + " ";
    for (int i = 0; i < line.length(); i++) {
        char ch = line.charAt(i);
        if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
            w.append(Character.toLowerCase(ch));
        } else if (w.length() > 0) {
            count.merge(w.toString(), 1, Integer::sum);
            w.setLength(0);
        }
    }
}
String best = "";
int bestCount = 0;
for (Map.Entry<String, Integer> e : count.entrySet()) {
    int c = e.getValue();
    if (c > bestCount || (c == bestCount && e.getKey().compareTo(best) < 0)) {
        best = e.getKey();
        bestCount = c;
    }
}
```

Java me `String` immutable hai, to word `StringBuilder` me banta hai aur poora hone par hi `String` me badalta hai. `count.merge(key, 1, Integer::sum)` nayi key ke liye 1 rakhta hai aur maujooda me 1 jodta hai. Hum letters ko `Character.isLetter` ki jagah saaf ranges se test karte hain, kyunki `isLetter` doosri lipiyon ke letters bhi maanta hai; 32 se 126 codes ke saath dono same result dete hain, par ranges theek wahi kehti hain jo statement kehta hai. Strings `compareTo` se compare hoti hain, kabhi `<` (jo strings ke liye compile nahi hota) ya `==` (jo references compare karta hai) se nahi.

**Ye sahi kyun hai?** Walk har non-letter par aur har line ke ant par theek ek word band karta hai, to wo theek letters ke sabse lambe runs banata hai, har ek chhote letters me. Map har aise word ko uske har aane par ek baar ginta hai, to `count[w]` utni baar hai jitni baar `w` bola gaya, aur keys ki ginti alag words ki ginti hai. Aakhri walk wo entry rakhta hai jo "pehle badi ginti, phir chhota word" order me best hai, aur us order me ek hi best entry hai, kyunki 2 alag words barabar nahi ho sakte.

**Kya ginte ginte hi best mil sakta hai, aakhri pass ke bina?** Haan, aur ise sochna achha sawaal hai. Jab bhi kisi word ki ginti badh kar `c` hoti hai, `(c, w)` ko usi niyam se ab tak ke best se compare karo, aur `w` jeete to best badlo. Ye sahi word par kyun khatam hota hai? Ginti sirf badhti hai. Maan lo `C` aakhri sabse badi ginti hai aur `w*` sabse chhota word jo us tak pahunchta hai. Jis pal `w*` `C` tak pahunchta hai, kisi word ke paas `C` se zyada nahi, aur jis word ke paas pehle se `C` hai wo `w*` se bada hai, to `w*` best ban jaata hai. Uske baad koi use hara nahi sakta: koi `C` paar nahi karta, aur jo word baad me `C` tak pahunchta hai wo bada hai. To online niyam kaam karta hai. Ye map par 1 pass bachata hai, jo waise bhi bahut sasta hai, isliye references alag pass rakhte hain, jo check karna aasaan hai. Par agar bhaashan stream me aaye aur har word ke baad abhi ka pasandeeda word dikhana ho, to online niyam theek wahi hai jo chahiye.

**Complexity boxes.** Brute force W words, D alag words aur L lambai ke words ke liye O(W · D · L) hai. Kya sorting madad karegi? Haan: saare W words sort karo, aur barabar words padosi ban jaate hain; phir runs par 1 walk har ginti deta hai, runs ki ginti D hai, aur pehla sabse lamba run sabse badi ginti wala sabse chhota word hai. Ye kul lambai S ke liye O(S log W) hai, aur C reference yahi karta hai, kyunki C me built-in hash map nahi. Hash map ginti O(S) expected time me karta hai. Humein saare S characters padhne hi hain, to O(S) sabse achha mumkin hai.

## Code likho

Agar 3 hisse saaf hain, to code chhota hai. Pehle sanity checks:

- Kya lines poori padhi jaati hain, aur pehli line aise padhi jaati hai ki koi khaali line peeche na chhute?
- Kya har non-letter separator hai: spaces, digits, punctuation, apostrophes?
- Kya line ke ant par khatam hone wala word gina jaata hai?
- Kya word me jaane se pehle har letter chhota hota hai?
- Kya tie ka niyam words compare karta hai (`w < best`), pehli baar dikhne ka order nahi?
- Kya doosri line map ka size hai?
- Kya khaali lines sambhli hain: koi word nahi, koi crash nahi?

**Padhne ke baare me.** Bhaashan `8 · 10^5` characters lamba ho sakta hai. C++ me `ios::sync_with_stdio(false)` ke saath `getline`, Java me `BufferedReader.readLine` aur Python me `sys.stdin.read()` ki 1 call ise kuch milliseconds me padh lete hain. Java me input ke ant par `readLine` `null` lautata hai; hamara chhota reader use khaali line bana deta hai, jo aakhri newline na hone par program ko crash hone se bachata hai.

**Python me kaatne ke baare me.** `8 · 10^5` characters par har character wala Python loop theek hai, limit se kaafi neeche. Chhota tareeka `re.findall("[a-z]+", text.lower())` hai, jo chhota karne ke baad chhote letters ka har run dhoondhta hai, aur JavaScript reference wahi regular expression use karta hai. Dono theek statement ke words dete hain. Reference me loop hai kyunki wo dry run ka har step dikhata hai.

**Brute force ke saath test karo.** Yahan brute force regular expression wala version hai, dictionary aur `(-count, word)` par `min` ke saath. Chhoti vocabulary, random case aur random punctuation wale random bhaashan case-sensitive ginti aur spaces par todna ek saath pakadte hain. Aisa test jisme top words tie karein aur unme sabse bada pehle bola jaaye, pehle-bola-gaya tie niyam pakadta hai.

[[code-tabs]]

C++, Java aur Python versions wahi walk aur wahi chunaav hain. JavaScript version har line chhoti karta hai aur `/[a-z]+/g` se runs dhoondhta hai, phir `Map` me ginta hai. C version har chhota kiya word 1 bade buffer me rakhta hai, words ki list sort karta hai, aur barabar words ke runs par chalta hai: runs ki ginti alag words ki ginti hai, aur pehla sabse lamba run jawab hai, kyunki runs dictionary order me aate hain.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalate hain. Hum dekhte hain ki har word band hota hai aur map me uski ginti badhti hai, aur phir map par wo pass jo best chunta hai.

[[visual:speech-word-count-dry-run]]

Words is order me band hote hain: `the`, `bus`, `the`, `train`, `and`, `the`, `bus`, `stop`. `the` 3 tak pahunchta hai aur `bus` 2 tak. Map par pass `the` ko 3 ke saath rakhta hai, aur output `the 3` aur `5` hai.

**Time complexity:** kaatte waqt har character ek baar dekha jaata hai, aur har word ek baar hash hota hai, to ginti O(S) hai, jahan S ≤ `8 · 10^5` kul lambai hai. Map par aakhri pass zyada se zyada D words ko best se compare karta hai, jo kul milakar bhi O(S) hai. Kul O(S): kuch million simple steps, jabki list par chalne wala brute force lagbhag `8 · 10^9` string comparisons karta hai.

**Space complexity:** map ke liye O(S), jo har alag word ek baar rakhta hai.

Dilchasp observations:

- **Word ki definition task ka dil hai.** Jab "word letters ka run hai" ko "letter badhata hai, baaki kuch bhi band karta hai" ki tarah code kar diya, har ajeeb case (digits, apostrophes, dashes, khaali lines) apne aap sambhal jaata hai.
- **Ginne se pehle normalise karo.** Case chhota karna 3 spellings ko 1 key banata hai. Yahi idea word ke map me jaane se pehle accents hatata hai, spaces trim karta hai, ya letters sort karta hai (anagrams ke liye).
- **Tie ke niyam comparison me rehte hain.** "Badi ginti, phir chhota word" 1 condition hai. Use 1 condition ki tarah likhna map par walk ko order se azaad rakhta hai.
- **Map ke saath alag ginti muft hai.** Wo map ka size hai.
- **Sorting hash map ka judwa hai.** Sorted words barabar words ko saath rakhte hain, to ginti runs par ek walk ban jaati hai, jaise C version karta hai.

Humne ise kaise test kiya:

- Brute force, regular expression aur dictionary ke saath, ne har chhota test check kiya.
- Mixed-case bhaashan (`The`, `tHe`, `THE`) case ke saath ginna pakadte hain.
- Commas, quotes, dashes, digits aur apostrophes se chipke words spaces par todna pakadte hain.
- Aise ties jahan tie wala sabse bada word pehle bola jaaye, pehle-bola-gaya niyam pakadte hain.
- Khaali lines aur sirf nishaan aur digits wali lines check karti hain ki koi khaali word na gina jaaye.
- `1.3 · 10^5` lagbhag saare alag words list par chalne wala brute force pakadte hain: wo limit se 30 guna se zyada chalta hai.
- `9 · 10^4` letters ka ek giant word, har line par dohraya, sabse lambi mumkin jawab line check karta hai.

Aam galtiyan:

- `The` aur `the` ko alag words ginna.
- Sirf spaces par todna, to `bus,` aur `bus` alag.
- Line ke ant par khatam hone wala word bhool jaana.
- Tie par pehle bola gaya word lena.
- `cin >> s` se padh kar phir lines dhoondhne ki koshish: yahan words ke liye chal jaata, par bahut se line tasks me toot jaata hai; lines padhna safe aadat hai.
- Word ko chhote letters ki jagah uske asli case me print karna.

Is chapter ke jude problems: `anagram-shelves` (ek aur hash map jiski key word ka saaf kiya roop hai), `ledger-line-number-sum` (line ko characters se tokens me kaatna) aur `anagram-roll-call` (ek key ke neeche words ginna).

Interview follow-ups:

- **Agar top `k` words chahiye?** Pehle jaisa gino, phir entries ko (ginti ghatti, word badhta) se sort karke `k` lo, ya O(D log k) ke liye size `k` ka heap rakho.
- **Agar apostrophe words ke andar rehna chahiye, taaki `don't` 1 word ho?** Kaatne ka niyam badlo: 2 letters ke beech ka apostrophe word badhata hai. Sirf step 2 badalta hai.
- **Agar text memory ke liye bahut bada ho, jaise kitaabon ka poora collection?** Tukdon me gino aur maps milao, ya har word ko kai files me se 1 me hash karo, har file alag gino, aur jawab jodo.
- **Agar `the` aur `and` jaise aam words ignore karne hon?** Stop words ko hash set me rakho aur ginne se pehle usme maujood word skip karo.
- **Agar text me English ke bahar ke letters ho sakte hain, jaise Hindi?** Tab "letter" ko Unicode samajhne wala test aur lowering chahiye, aur program ko input single bytes ki jagah UTF-8 text ki tarah padhna hoga.

**Revision card:** poori lines padho; letter word badhata hai, baaki kuch bhi aur line ka ant use band karte hain; case chhota karo; `count[w] += 1`; best = badi ginti, phir chhota word; distinct = map ka size; kabhi sirf spaces par mat todo, kabhi case ke saath mat gino, tie par kabhi pehle bola gaya word mat lo.

**Theek tay karo ki word kya hai, text ko us niyam se character by character kaato, aur ginti hash map ko karne do.**
