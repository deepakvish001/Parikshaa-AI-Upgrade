## Samasya

**Akhbaar me chhape `n` words aur headline ke `m` words diye hain. Tay karo ki kya headline akhbaar se kaati ja sakti hai, har chhapa word zyada se zyada ek baar use karke. Agar nahi, to headline ka wo pehla word print karo, headline ke order me, jiski baari aane par koi copy nahi bachi.**

```
Input:
6
school me kal mela hai mela
4
kal mela mela mela

Output:
NO mela
```

Akhbaar me `mela` 2 baar chhapa hai, aur `kal` ek baar. Students `kal` kaatte hain, phir `mela`, phir `mela` dobara. Isse `mela` ki dono copies khatam ho jaati hain. Jab headline ka 4th word, 3rd `mela`, aata hai, to kaatne ko kuch nahi bacha, to jawab `NO mela` hai.

## Samasya samjho

Turant code par mat koodo. Kahani me 3 niyam chhupe hain, aur har ek program badalta hai, to unhe saaf saaf bolte hain.

**Niyam 1: har chhapa word ek baar kaata jaata hai.** 2 baar chhapa word 2 cuttings deta hai, usse zyada nahi. To sawaal ye nahi ki "kya akhbaar me ye word hai?" balki "kya akhbaar me ye word **kaafi baar** hai?"

**Niyam 2: words bilkul match hote hain.** `mela` aur `melaa` alag hain. `news` aur `newspaper` alag hain. Koi aadha matching nahi, aur kisi word ko tukdon me kaatna nahi. Saare words chhote letters me hain, to capital letters ke baare me sochna nahi padta.

**Niyam 3: headline order me chipkaayi jaati hai, aur hum us order me pehli naakaami batate hain.** Students headline ke words ek ek karke lete hain. Har word ke liye wo ek nayi copy kaatte hain. Jab pehli baar kisi word ki koi copy nahi bachi, wo ruk jaate hain, aur wahi word jawab hai. Ye tab maayne rakhta hai jab kai words kam padte hain. Teesre sample me `pani` aur `bijli` dono khatam hote hain, par `pani` 3rd word par khatam hota hai aur `bijli` sirf 4th par, to jawab `pani` hai.

Akhbaar ke un words ka kya jo headline kabhi use nahi karti? Wo bas bach jaate hain. Extra words me kuch galat nahi.

Hal ka dhaancha, hal jaanne se pehle:

```
count the copies of every newspaper word
for each headline word, in order:
    no copy left?  -> print NO and the word, stop
    otherwise      -> use 1 copy
print YES
```

> **Note:** Jab problem "pehli" naakaami poochhe, to dhyaan se padho: **kis** order me pehli? Yahan headline ka order hai, jis order me words khatam hote hain. Alphabet ka order nahi, akhbaar ka order nahi, aur "jo word kul milakar kam hai" wo bhi nahi. Coding se pehle order ko 1 vaakya me likh lena ek wrong answer bachata hai.

### Input ke baare me sawaal

- Kitne words? **Akhbaar me 10^5 tak aur headline me 10^5 tak.**
- Word kitna lamba? **1 se 10 chhote letters.** Words chhote hain, to 1 word compare ya hash karna sasta hai.
- Kya word repeat ho sakta hai? **Haan, dono lists me.** Counts ki poori baat yahi hai.
- Kya headline ka word akhbaar me bilkul na ho, aisa ho sakta hai? **Haan.** Tab shuru se uski 0 copies hain, aur jaise hi uski baari aati hai wo fail hota hai.

### Output ke baare me sawaal

- Safalta par kya print karein? **Sirf `YES`.**
- Naakaami par kya print karein? **`NO`, ek space, aur word.** Sirf 1 word: pehla jo fail hota hai.
- Kya kai output sahi ho sakte hain? **Nahi.** Headline ka order pehli naakaami tay karta hai.

Chhote sawaal, par har ek code ko shape deta hai: hume counts chahiye, haan/na wala set nahi; hume exact string keys chahiye; aur hume headline ko uske apne order me chalna hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** akhbaar `school me kal mela hai mela`, headline `kal mela mela mela` → `NO mela`.

**Kyun ye example?** Headline ka har word akhbaar me aata hai. Jo hal sirf "kya ye word akhbaar me hai?" check karta hai wo `YES` print karta hai. Sach ye hai ki `mela` 3 baar chahiye aur 2 baar chhapa hai.

**Example 2:** akhbaar `aaj ka taaza samachar aaj ka mausam`, headline `aaj ka mausam` → `YES`.

**Kyun ye example?** Akhbaar me headline ki zaroorat se zyada hai: `aaj` aur `ka` do baar chhape hain, `taaza` aur `samachar` bilkul use nahi hote. Bache hue words theek hain. Sahi hal ko unki shikaayat nahi karni chahiye.

**Example 3:** akhbaar `pani bijli`, headline `bijli pani pani bijli` → `NO pani`.

**Kyun ye example?** 2 words khatam hote hain. `bijli` headline ka pehla word hai aur do baar chahiye, to jo hal "headline ka pehla word jiski kul zaroorat zyada hai" dhoondhta hai wo `bijli` chunta hai. `bijli` alphabet ke order me bhi pehla hai. Par chipkaane ke order me 3rd word, `pani`, pehla hai jise koi copy nahi milti. Order ka niyam faisla karta hai.

Chalo Example 3 par index 0 se shuru karte hain aur headline haath se chipkaate hain. Akhbaar deta hai `bijli: 1, pani: 1`.

- Word 1, `bijli`: 1 copy bachi. Kaato. Ab `bijli: 0, pani: 1`.
- Word 2, `pani`: 1 copy bachi. Kaato. Ab `bijli: 0, pani: 0`.
- Word 3, `pani`: 0 copies bachi. Ruko. Jawab `NO pani` hai.

Hum word 4 ko dekhte bhi nahi. Yahi shabdon me brute force hai: headline ke har word ke liye ek copy dhoondho aur hata do.

Observations:

- **Hume har word ki copies ki ginti chahiye, sirf ye nahi ki wo hai ya nahi.** Jab words repeat hon to "kya wo hai?" kaafi nahi.
- **Word kaatna baad ke words ka count badalta hai.** Word 3 ka check is par nirbhar hai ki words 1 aur 2 ne kya khatam kiya. To headline ko order me process karna hai aur saath saath update karna hai.
- **Akhbaar ka order maayne nahi rakhta.** Sirf ye ki har word ki kitni copies hain.
- **Headline ke har word ko 1 lookup aur 1 badlaav chahiye.** Agar counts hash map me hain, to dono average me O(1) hain.

### Brute force

Seedha tareeka akhbaar ko words ki list ki tarah rakhta hai aur headline ke har word ke liye list me dhoondhta hai aur 1 copy hata deta hai:

```
paper = list of newspaper words
for each headline word w, in order:
    if w is in paper:
        remove 1 copy of w from paper
    else:
        print "NO", w and stop
print "YES"
```

Ye saaf taur par sahi hai: ye bilkul wahi karta hai jo students kainchi se karte hain. Ye kitna slow hai? `n` words tak ki list me dhoondhna `n` steps tak leta hai, aur list ke beech se hatana bhi `n` words tak khiskaata hai. `m` headline words ke saath ye lagbhag `n · m` steps hain. `n = m = 10^5` ke liye ye **10^10 steps** hain, 1 second se bahut aage. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Jab bhi brute force loop ke andar "list me dhoondho, phir usme se hatao" karta hai, to counting map aksar dono steps ki jagah le leta hai: dhoondhna lookup ban jaata hai aur hatana `count - 1`.

### Optimal

Hum list ki jagah **frequency map** rakhte hain: word → abhi bachi copies ki ginti.

```
have = empty map
for each newspaper word w:
    have[w] = have[w] + 1
for each headline word w, in order:
    left = have[w]  (0 if w is not a key)
    if left == 0:
        print "NO", w and stop
    have[w] = left - 1
print "YES"
```

Chalo isse Example 1 chalate hain. Akhbaar `school me kal mela hai mela` deta hai:

```
have = {school: 1, me: 1, kal: 1, mela: 2, hai: 1}
```

- `kal`: `left = 1`. Kaato, `have[kal] = 0`.
- `mela`: `left = 2`. Kaato, `have[mela] = 1`.
- `mela`: `left = 1`. Kaato, `have[mela] = 0`.
- `mela`: `left = 0`. Ye pehla word hai jiski koi copy nahi bachi: `NO mela` print karo aur ruko.

Haath wala hi jawab, akhbaar ke liye 6 map updates aur headline ke liye 4 lookups ke saath.

Ab Example 3, order wale jaal wala. Akhbaar `pani bijli` deta hai `have = {pani: 1, bijli: 1}`.

- `bijli`: `left = 1`. Kaato, `have[bijli] = 0`.
- `pani`: `left = 1`. Kaato, `have[pani] = 0`.
- `pani`: `left = 0`. `NO pani` print karo aur ruko.

Map ko kabhi ye jaanna nahi pada ki `bijli` kul milakar do baar chahiye. Wo har step par sirf 1 sawaal ka jawab deta tha: "kya abhi koi copy bachi hai?" Yahi sawaal students deewar par, haath me kainchi lekar, poochte hain, aur isi liye jawab bina extra kaam ke chipkaane ke order me nikalta hai.

Example 2 doosri taraf dikhata hai. Map `{aaj: 2, ka: 2, taaza: 1, samachar: 1, mausam: 1}` hai. Headline `aaj ka mausam` `aaj`, `ka` aur `mausam` ko har ek ko 1 kam karti hai, aur unme se koi bhi apni baari par 0 nahi hai, to loop khatam hota hai aur hum `YES` print karte hain. Map me aakhir me abhi bhi `aaj: 1, ka: 1, taaza: 1, samachar: 1` hain, bache hue words, aur kisi ko unhe dekhne ki zaroorat nahi.

**Ye sahi kyun hai?** Har pal `have[w]` theek `w` ki chhapi copies minus pichhle headline words ke liye pehle se kaati gayi copies hai. Ye shuru me sach hai (abhi kuch nahi kata), aur har step ke baad sach rehta hai, kyunki har cut us word ka count theek 1 kam karta hai. To jab headline ka word `j` aata hai, `have[w] == 0` ka matlab theek yahi hai ki "uski baari par `w` ki koi copy nahi bachi". Kyunki hum headline ko order me chalte hain aur pehle aise word par rukte hain, hum headline ke order me pehli naakaami print karte hain. Agar koi word fail nahi hota, to har word ko apni copy mili, to headline ban sakti hai.

Ab lalchaane wale galat mod.

Pehla hai **set**. "Kya headline ka har word akhbaar me mil sakta hai?" set ka sawaal lagta hai: akhbaar ke words set me daalo, aur headline ka har word check karo. Example 1 par har word milta hai, to program `YES` print karta hai. **Par ye galat jawab deta hai!** Set bhool jaata hai ki `mela` kitni baar chhapa tha. Seekh: jab cheezein khatam ho sakti hain, to **counts** rakho, sirf maujoodgi nahi.

Doosra galat mod hai pehle sab gin lena aur phir kisi aur order se "kam" word chunna. Tum akhbaar gin te ho, headline gin te ho, aur aisa word dhoondhte ho jiska headline count akhbaar ke count se bada hai. Ye YES ya NO sahi tay karta hai. Par kaunsa kam word print karoge? Agar `TreeMap` par loop karte ho, to alphabet me pehla kam word milta hai: Example 3 me `bijli`. Agar headline par loop karke pehla word print karte ho jiski **kul** zaroorat zyada hai, to bhi `bijli` milta hai, kyunki `bijli` headline ka pehla word hai. Dono galat hain: `bijli` sirf 4th word par khatam hota hai, aur `pani` 3rd par. Kul counts batate hain **ki** koi word fail hota hai, par **kab** nahi. Sirf headline chalna aur saath saath kaatna batata hai kab.

Teesra, chhota jaal gaayab word dhoondhna hai. C++ me jo word key nahi hai uspar `have[w]` chupchaap use count 0 ke saath daal deta hai. Yahan isse sahi jawab milta hai (0 copies matlab "gaayab"), par map me keys badh jaati hain. `find` use karne se ye bachta hai. Java me gaayab key par `have.get(w)` `null` lautaata hai, aur `null` ko `int` me unbox karna `NullPointerException` phenkta hai; `getOrDefault(w, 0)` use karo.

**C++: `unordered_map<string, int>` aur `find`.**

```cpp
unordered_map<string, int> have;
have.reserve(2 * n);
for (int i = 0; i < n; i++) {
    string w;
    cin >> w;
    have[w]++;
}
int m;
cin >> m;
for (int j = 0; j < m; j++) {
    string w;
    cin >> w;
    auto it = have.find(w);
    if (it == have.end() || it->second == 0) {
        cout << "NO " << w << "\n";
        return 0;
    }
    it->second--;
}
cout << "YES\n";
```

Pehla word fail hote hi hum padhna band kar dete hain. Baaki input bas padha nahi jaata, jo theek hai: program wahin khatam hota hai.

**Java: `HashMap<String, Integer>` `merge` aur `getOrDefault` ke saath.**

```java
HashMap<String, Integer> have = new HashMap<>();
for (int i = 0; i < n; i++) have.merge(in.next(), 1, Integer::sum);
int m = in.nextInt();
for (int j = 0; j < m; j++) {
    String w = in.next();
    int left = have.getOrDefault(w, 0);
    if (left == 0) {
        System.out.println("NO " + w);
        return;
    }
    have.put(w, left - 1);
}
System.out.println("YES");
```

Java `String` ka `hashCode` aur `equals` accha hai, to same letters wale 2 alag `String` objects same key hain. Yahi exact matching hume chahiye.

## Code likho

Agar ginti ka idea saaf hai, to ye hissa chhota hai. Pehle sanity checks:

- Kya map copies ginta hai, taaki do baar chhapa word 2 de?
- Kya headline apne order me chalti hai, har cut ke baad count kam karke?
- Kya akhbaar me bilkul na hone wala word 0 copies maana jaata hai, bina crash ke?
- Kya program pehli naakaami par rukta hai aur theek `NO word` print karta hai?
- Kya wo `YES` sirf poori headline chipakne ke baad print karta hai?

[[code-tabs]]

Python, C++, Java aur JavaScript programs word se bachi copies tak ka hash map use karte hain. C program ke paas hash map nahi hai, to wo akhbaar ke words ek baar sort karta hai; tab barabar words ek doosre ke paas baithte hain, binary search word ka block dhoondhta hai, aur ek chhota array yaad rakhta hai ki us block ki kitni copies kaati gayi. Ye O((n + m) log n) hai, phir bhi brute force se bahut neeche. Java words `In` reader ke `next()` se padhta hai, jo 2 · 10^5 words ke liye `Scanner` se bahut tez hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur counts ko akhbaar ke liye badhte aur headline ke liye ghat te dekhte hain.

[[visual:cuttings-dry-run]]

Akhbaar map bharta hai, `mela` 2 tak pahunchta hai. Phir headline `kal` aur `mela` ki dono copies kaatti hai, aur 3rd `mela` ko 0 milta hai, to `NO mela` print hota hai.

**Time complexity:** average me O(n + m). Akhbaar ka har word 1 map update hai aur headline ka har word zyada se zyada 1 lookup aur 1 update hai, har ek average me O(1) (zyada se zyada 10 letters ka word hash karna constant kaam hai). `n = m = 10^5` ke liye ye 2 · 10^5 map operations hain, brute force ke 10^10 steps ke saamne.

**Space complexity:** map ke liye O(n), akhbaar ke har alag word ki zyada se zyada 1 key.

Dilchasp observations:

- **"Kya B A se ban sakta hai?" ginti ka sawaal hai.** A gino, phir B ko counts khatam karne do.
- **Jab khatam hone ka order maayne rakhe, to use chalo.** Kul counts haan ya na tay karte hain; sirf chalna pehli naakaami dhoondhta hai.
- **Gaayab key bas 0 ka count hai.** Har language me use waise hi, surakshit tareeke se, sambhalo.
- **Jaldi rukna muft hai.** Ek word fail hone ke baad uske baad ka kuch bhi jawab nahi badalta.

Humne kaise test kiya:

- Brute force, list se words kaatne wala, har chhote test par check hua.
- Jin tests me headline ka har word aata hai par kuch bahut kam baar, wo set wali galti pakadte hain.
- Jin tests me chipkaane ke order me pehle khatam hone wala word na alphabet me pehla kam word hai aur na sabse zyada kul zaroorat wala pehla word, wo dono "pehle gino" wali galtiyan pakadte hain.
- Jin tests me gaayab word akhbaar me bilkul nahi hai, ya 1 letter se alag hai, wo exact matching check karte hain.
- Jin tests me har copy theek use hoti hai, aur jin me akhbaar me bahut extra words hain, wo YES wali taraf check karte hain.
- `n = m = 10^5` wale tests speed check karte hain.

Aam galtiyan:

- Counts ki jagah set use karna.
- Alphabet me pehla kam word batana.
- Pehla word batana jiski kul zaroorat zyada hai.
- Akhbaar me na hone wale headline word par crash hona (Java `null`).
- Bina word ke `NO` print karna, ya extra text ke saath `YES`.
- `mela` aur `melaa` ko same word maanna, ya word ke hisse ko match karna.

Is chapter ki related problems: `shared-stickers-count` (barabar values se match hone wali 2 lists, har item ek baar use, 2 counts me chhote se gina hua), `same-route-groups` (list ke words ko key me badalna) aur `shortest-span-max-frequency` (har key ke liye extra facts wala frequency map).

Interview follow-ups:

- **Agar words ki jagah letters kaate jaayein to?** Wahi idea 26 counters ke saath: size 26 ka seedha array map ko harata hai, kyunki keys chhoti aur pata hain.
- **Agar har gaayab word print karna ho, kitni copies kam hain ke saath?** Dono lists gino aur har us word ke liye `need - have` print karo jahan wo positive hai, headline me pehli baar aane ke order me.
- **Agar akhbaar bahut bada ho aur stream ki tarah aaye, par headline chhoti ho?** Headline gino, aur akhbaar padhte hue headline ki zarooratein kam karo; jaise hi har zaroorat 0 ho, ruk jao.
- **Agar capital letters maayne na rakhein to?** Ginti se pehle har word ko lowercase karo. Tab key normalised roop hai, jaise is chapter ki grouping problems me.

**Revision card:** akhbaar ko hash map me gino; headline ko order me chalo; `have[w] == 0` → `NO w` aur ruko; warna `have[w] - 1`; end → `YES`; O(n + m); jaal: set, alphabet ya "kul zaroorat" ka order, gaayab keys.

**Jab ek list doosri se banani ho, to source ek baar gino aur target ko apne order me counts khatam karne do: jo count pehle 0 par pahunche wahi jawab hai.**
