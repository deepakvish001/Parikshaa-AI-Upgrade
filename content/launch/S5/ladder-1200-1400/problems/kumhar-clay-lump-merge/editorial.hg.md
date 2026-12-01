## Samasya

**`n` mitti ke golon ki ek line di gayi hai. Baar-baar, barabar wajan wale padosi golon ka sabse left pair goondh kar dugne wajan ka ek gola banaya jaata hai, usi jagah. Jab koi do padosi barabar na rahein, tab jo line bachti hai wo print karo.**

```text
Input              Output
7                  3
2 2 4 3 3 6 1      8 12 1
```

`2 2` `4` banta hai, aur wo `4` ab purane `4` ke bagal me hai, to dono `8` bante hain. Phir `3 3` `6` banta hai, jo purane `6` se milkar `12` banta hai. `1` ka koi barabar padosi nahi. Teen gole bachte hain.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Ye ladder problem hai, to topic chhupa hua hai. Statement ek process batata hai, "ye step tab tak dohraao jab tak kuch na badle". Jab ladder problem tumhe process de, to pehle poochho: "kya seedha process kaafi tez hai?" Agar nahi, to aisa structure dhoondho jo wahi steps unhe dhoondhe bina kare. Yahan wo structure ek **stack** hai.

Chalo statement ko uske **key hisson** me todte hain:

- Gole ek **line** me hain, aur sirf **padosi** goondhe ja sakte hain.
- Do padosi tabhi goondhe jaate hain jab unke wajan **barabar** hon.
- Naye gole ka wajan **dugna** hai aur wo **usi jagah** aata hai, to ab wo apne padosiyon ke barabar ho sakta hai. Ye ek **chain** hai: ek goondhna agla goondhna paida kar sakta hai.
- Jab kai barabar pairs hon, to **sabse left** wala pehle jaata hai. Kram nateeja badalta hai: `3 3 3` `6 3` deta hai, `3 6` nahi.
- Hum bache golon ki ginti aur unke wajan print karte hain.
- `200000` tak gole, `10^6` tak wajan, aur goondhe hue wajan `2^31` paar kar sakte hain.

Kisi bhi logic se pehle, us function ka shape likhte hain jo hum bharenge:

```cpp
vector<long long> kneadAll(const vector<long long>& w);  // the final row, left to right
```

### Input ke baare me sawaal

- Kya `n` 1 ho sakta hai? **Haan.** Kuch goondha nahi ja sakta; ek gola print karo.
- Kya wajan koi bhi number ho sakta hai, sirf do ki ghaat nahi? **Haan.** `3 3` `6` banta hai, aur `6 6` `12`.
- Kya barabar gole jo padosi nahi hain goondhe jaate hain? **Nahi.** `5 7 5` me do `5` kabhi nahi milte, kyunki `7` unke beech rehta hai.

### Output ke baare me sawaal

- Kya line khaali khatam ho sakti hai? **Nahi.** Goondhna do golon ko ek banata hai, to kam se kam ek gola hamesha bachta hai.
- Wajan kitna bada ho sakta hai? `10^6` gram ke `200000` gole `2^k · 10^6` gram ke golon me goondhe ja sakte hain. Ek line me `2^17 = 131072` golon se ye lagbhag `1.3 · 10^11` hai. Isme **64 bits** chahiye.

### Speed ke baare me sawaal

- Kitni baar goondhna ho sakta hai? Zyada se zyada `n - 1`, kyunki har baar ek gola kam hota hai.
- Ek seedha step kitna lagta hai? Sabse left barabar pair dhoondhne ka matlab left se scan karna, `n` golon tak. Array ke beech se gola hatana bhi `n` tak values khiskaata hai.
- To seedha process lagbhag `n · n` tak le sakta hai. `n = 200000` aur buri line par ye lagbhag `10^10` steps hai: **bahut dheema**.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
w = 2 2 4 3 3 6 1   ->  8 12 1
```

**Kyun ye example?** Ye pehla sample hai. Isme do chains hain: `2 2` ek `4` banata hai jo agle `4` se milta hai, aur `3 3` ek `6` banata hai jo agle `6` se milta hai. Yahan dono chains **right** ki taraf chalti hain: naya gola us gole se milta hai jo agla aata hai. Neeche teesra example aisi chain dikhata hai jo left ki taraf chalti hai.

```text
w = 3 3 3 5 5 10   ->  6 3 20
```

**Kyun ye example?** Ye doosra sample hai, aur dikhata hai ki "sabse left" kyun maayne rakhta hai. `3 3 3` me dono pairs barabar hain. Sabse left pair goondha jaata hai, aur `6 3` milta hai. Right pair se `3 6` milta. Doosra hissa, `5 5 10`, phir ek chain hai: `10` `10` se milkar `20` banta hai.

```text
w = 8 4 2 1 1   ->  16
```

**Kyun ye example?** Yahan chain **ulti** chalti hai. `1 1` `2` banta hai, jo apne left ke `2` se milta hai, phir `4`, phir `8`, aur poori line `16` ka ek gola ban jaati hai. Ek goondhna jahan hua usse bahut left tak barabar pairs jaga sakta hai. Har hal ko ye sambhaalna hoga.

### Kaunsa auzaar, aur kyun

Clue hai "tab tak dohraao jab tak kuch na badle", saath me "sabse left pair". Aisa process aksar bhes badla hua **stack** hota hai: line ka jo hissa hum tay kar chuke hain wo stack hai, aur kuch naya sirf uske top par ho sakta hai. Ye wahi auzaar hai jo S5 me bracket matching aur takraati gaadiyon me tha. Ye tez kyun hai, iska kaaran **amortized analysis** hai: har gola ek baar push aur zyada se zyada ek baar pop hota hai, to kul kaam O(n) hai, bhale hi ek push lambi chain chala de.

### Brute force

Seedha process:

```text
loop:
    find the smallest i with row[i] == row[i + 1]
    if there is none: stop
    row[i] = 2 * row[i]; remove row[i + 1]
```

Ye sahi hai, kyunki ye statement shabd-dar-shabd hai. Ye hamara `brute.py` hai. Par har round me left se scan aur beech se hatana lagta hai. `odd odd odd ... odd 2 2 2 ... 2` jaisi line par (bina barabar padosiyon ke 100000 chhote odd gole, phir `2` ke 100000 gole), har round ko `2` ke pehle pair tak pahunchne se pehle poora odd hissa scan karna padta hai, aur lagbhag 100000 rounds hain. Ye lagbhag `10^10` steps hai. C++ me ye kai second leta hai, aur hamare anti tests ise pakad lete hain.

### Optimal

**Step 1: left hissa tay ho jaata hai.** Seedhe process ke kisi bhi pal line dekho, aur `i` ko sabse left barabar pair ki jagah maano. `i` ke left me sab kuch bina barabar padosiyon ka hai. Ab key sawaal: kya wo left hissa kabhi phir badal sakta hai?

Badal sakta hai, par sirf apne **right sire** se. Jagah `i` par goondhna `i` par naya gola banata hai. Agar wo `i - 1` wale gole ke barabar hai, to wahi naya sabse left pair banta hai. Left hisse ke andar gehre me kuch nahi badal sakta, kyunki uske gole aur unke padosi wahi rehte hain.

**Step 2: left se chalo.** To line ko left se right banate hain aur **tay hisse** ko ek stack `st` me rakhte hain, is niyam ke saath: `st` me kabhi do barabar padosi nahi.

- Agla gola `x` lo aur `st` par push karo.
- Ab do padosi sirf stack ke **upar ke do** me barabar ho sakte hain. Agar barabar hain, to ek pop karo aur doosre ko dugna karo. Naya top phir neeche wale gole ke barabar ho sakta hai, to jab tak upar ke do barabar hain dohraao.
- Jab upar ke do alag hon, `st` phir bina barabar padosiyon ka hai. Agle gole par jao.

```text
st = []
for x in w:
    push x
    while top two are equal:
        pop one, double the other
```

**Step 3: ye theek sabse-left niyam hai.** Stack wahi goondhna, usi kram me, kyun karta hai jo statement kehta hai? Stack process ke kisi bhi pal, poori line `st` hai aur uske baad abhi na padhe gaye gole. `st` ke andar koi barabar padosi nahi. To poori line ka sabse left barabar pair ya to:

- `st` ke upar ke do hain, agar wo barabar hain (ye sirf push ya goondhne ke turant baad hota hai), ya
- aur right me kahin hai, na padhe gayon ke beech, ya `st` ke top aur agle gole ke beech.

Pehle case me stack theek wahi pair goondhta hai. Doosre case me stack agla gola padhta hai, jo bina kuch goondhe seema ko right khiskaata hai; seema ke right ka pehla barabar pair theek tab "upar ke do" banega jab uska right gola push hoga, aur tab tak uske pehle ka sab kuch ankahua rehta hai. To stack wahi pairs goondhta hai jo sabse-left niyam, usi kram me. Aakhri lines ek jaisi hain.

Editorial likhne se pehle humne ye daava sainkdon random chhoti lines par brute force ke against check bhi kiya. Kisi bhi "structure wahi karta hai jo process" wale tark ke liye ye acchi aadat hai.

**Step 4: ye tez kyun hai.** Ek push lambi chain chala sakta hai, to ek step dheema ho sakta hai. Par poora run gino: har gola **ek baar** push hota hai, aur har goondhna **ek** gola pop karta hai jo kabhi wapas nahi aata. To poore run me goondhna `n` se kam baar hota hai, aur kul kaam O(n) hai. Ye S5 ka amortized tark hai: for loop ke andar while loop apne aap O(n^2) nahi hota.

Ye raha pehle sample par stack:

```text
x = 2: st = 2
x = 2: st = 2 2 -> knead -> 4
x = 4: st = 4 4 -> knead -> 8
x = 3: st = 8 3
x = 3: st = 8 3 3 -> knead -> 8 6
x = 6: st = 8 6 6 -> knead -> 8 12
x = 1: st = 8 12 1
```

Saat push aur chaar goondhne. Jawab `3` gole hai: `8 12 1`.

### Doosra sample stack par

Doosra sample sabse-left niyam check karta hai, to use bhi chalate hain:

```text
x = 3: st = 3
x = 3: st = 3 3 -> knead -> 6
x = 3: st = 6 3            (6 and 3 differ: stop)
x = 5: st = 6 3 5
x = 5: st = 6 3 5 5 -> knead -> 6 3 10
x = 10: st = 6 3 10 10 -> knead -> 6 3 20
```

Pehle do `3` teesre `3` ke padhe jaane se **pehle** hi goondh diye jaate hain. Yahi sabse-left niyam hai: jis pal doosra `3` push hota hai, poori line `3 3 3 5 5 10` ka sabse left barabar pair pehle do `3` hain. Stack ko doosre aur teesre `3` ko goondhne ka mauka hi nahi milta, kyunki tab tak doosra `3` ja chuka hai. To stack `6 3 20` deta hai, expected output.

### Invariant, ek baar phir

Kai stack problems ek aise vaakya se prove hoti hain jo har step ke baad sach rehta hai. Ye raha:

**Har gole ke poori tarah process hone ke baad, `st` me koi do barabar padosi nahi, aur `st` theek wahi line hai jo seedha process ab tak padhe gaye golon se banata.**

- Shuru me `st` khaali hai, to dono hisse sach hain.
- Push pehla hissa sirf upar ke do par tod sakta hai.
- `while` loop use theek karta hai, sirf upar ke do ko goondh kar, jo current line ka sabse left barabar pair hain.
- Jab loop rukta hai, pehla hissa phir sach hai, aur har kiya gaya goondhna wahi tha jo statement maangta hai.

Jab saare gole padh liye jaate hain, invariant kehta hai ki `st` aakhri line hai. "Shuru me sach, har step se bana rehta" wale shape ka proof practice karne layak hai, kyunki interviewers aksar poochhte hain "stack sahi kyun hai?".

### Wrong turns

**Wrong turn 1: ek baar goondho aur aage badho.** Ek chhota loop hai "agar naya gola top ke barabar hai, to top dugna karo; warna push karo". `8 4 4` par ye `8 8` deta hai: dugna hua `8` apne neeche ke `8` se kabhi compare nahi hota. Chain hi samasya ki poori baat hai; isme `while` chahiye, `if` nahi.

**Wrong turn 2: right sira.** "Goondhna symmetric hai, to main right se chal sakta hoon." Ye symmetric nahi hai, kyunki statement **sabse left** pair tay karta hai. Right se chalna **sabse right** pair pehle goondhta hai. `3 3 3` par ye `3 6` deta hai. Seekh: jab statement koi kram de, to disha chunne se pehle teen element wale example se check karo.

**Wrong turn 3: `int` wajan.** Line me `10^6` gram ke 4096 gole lagbhag `4.1 · 10^9` gram ke ek gole me goondhe jaate hain. Ye `2^31 - 1 = 2147483647` se upar hai. Java me `int` chupchaap ghoom jaata hai, aur print hua wajan galat hota hai.

**Wrong turn 4: beech se delete.** Agar scan pichhle goondhne ki jagah se aage bhi chale, tab bhi array ke beech se gola hatana (`vector::erase`, `list.pop(i)`) uske baad ke har gole ko khiskaata hai. Lambi line ke aage bahut goondhne ho to ye phir O(n^2) hai. Stack beech se kabhi delete nahi karta: ye sirf top par push aur pop karta hai.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya har gola kisi compare se pehle push hota hai? Haan.
- Kya check `while` hai, taaki chains chalti rahein? Haan.
- Kya loop check karta hai ki stack me kam se kam do gole hain? Haan, `len(st) >= 2`.
- Kya wajan 64-bit hain? Haan.
- Kya output pehle ginti aur phir line hai? Haan.

Languages par kuch baatein:

- **C++**: stack ki tarah ek `vector<long long>` (`push_back`, `back`, `pop_back`). Speed ke liye output ek `string` me banao.
- **Java**: `size` index ke saath `long[]` array sabse tez stack hai. `StringBuilder` se print karo.
- **Python**: `append` aur `pop` ke saath ek list. `st[-1]` aur `st[-2]` upar ke do hain.
- **C**: index ke saath `long long` array, print ke liye `%lld`.
- **JavaScript**: wajan lagbhag `1.3 · 10^11` se neeche rehte hain, `2^53` se bahut neeche, to saade numbers exact hain.

[[code-tabs]]

Poora hal ek `for` loop hai jiske andar ek `while` loop. Proof code se lamba hai, aur stack simulations me ye normal hai.

## Jaancho aur seekho

Chalo pehle sample par code dekhte hain. Har gola tay line ke right sire par push hota hai, aur barabar upar wale pair tab tak goondhe jaate hain jab tak upar ke do alag na hon.

[[visual:clay-lumps-dry-run]]

### Time complexity kya hai?

Har gola ek baar push hota hai. Har goondhna ek gola pop karta hai, aur pop hua gola hamesha ke liye gaya, to poore run me zyada se zyada `n - 1` goondhne hain. Har push aur har goondhna O(1) hai. **Time complexity** O(n) hai. `n = 200000` par ye kuch lakh stack operations hain, buri line par seedhe process ke lagbhag `10^10` ke against.

### Space complexity kya hai?

Stack ke liye O(n), jo zyada se zyada `n` gole rakhta hai.

### Lambi chain, haath se

`1 1 2 4 8` aur `8 4 2 1 1` aazmao. Ye ek doosre ke aaine hain, par stack par chains bahut alag dikhti hain:

```text
1 1 2 4 8:
x = 1: st = 1
x = 1: st = 1 1 -> 2
x = 2: st = 2 2 -> 4
x = 4: st = 4 4 -> 8
x = 8: st = 8 8 -> 16

8 4 2 1 1:
x = 8: st = 8
x = 4: st = 8 4
x = 2: st = 8 4 2
x = 1: st = 8 4 2 1
x = 1: st = 8 4 2 1 1 -> 8 4 2 2 -> 8 4 4 -> 8 8 -> 16
```

Pehli line me har push turant goondhta hai, ek-ek step. Doosri line me chaar push tak kuch nahi hota, aur phir ek push lagatar chaar goondhne chala deta hai. Dono `16` par khatam hoti hain. Ye amortized analysis aankhon ke saamne hai: doosri line apne saare goondhne aakhir me chukaati hai, par kul ab bhi zyada se zyada `n - 1` hai.

### Code ko ek baar phir padho

Code ki teen chhoti choices dekhne layak hain.

Loop ki shart `len(st) >= 2 and st[-1] == st[-2]` lambai **pehle** check karti hai. Python me ek element ki list me `st[-2]` nahi hota, aur C++ me size 1 par `st[st.size() - 2]` vector ke bahar padhta hai. Dono tests ka kram code ko surakshit rakhta hai.

Goondhna pop ke baad `top * 2` ko purane top ke **neeche** wale gole me likhta hai. Tum do baar pop karke dugna push bhi kar sakte ho. Dono sahi hain; code wala version do ki jagah ek pop aur ek push ki jagah ek write karta hai.

Output ek hi tukde me banta hai. `200000` tak numbers ke saath, C++ me `endl` ya Java me `System.out.println` se ek-ek karke print karna dheema ho sakta hai, kyunki har call output flush karti hai. `string` ya `StringBuilder` isse bachaata hai.

### Dheema idea sach me dheema kyun hai

Chalo anti line `odd odd ... odd 2 2 ... 2` par, har tarah ke 100000 golon ke saath, seedha process gino. Odd hissa kabhi nahi badalta, kyunki 2s ka koi goondha hua gola (hamesha do ki ghaat, yaani even) kisi odd gole ke barabar nahi ho sakta. 2s aapas me kul lagbhag 100000 baar goondhe jaate hain. Har goondhne se pehle scan 100000 odd golon ke paar chalta hai, kyunki sabse left barabar pair hamesha 2s me hai. To akele scans lagbhag `100000 · 100000 = 10^10` compares lete hain. Iska hamara C++ version is line par lagbhag 4 second leta hai, 1 second ki limit ke against. Stack lagbhag 200000 push aur 100000 goondhne karta hai: har hazaar golon par ek millisecond se bahut kam kaam.

### Dilchasp observations

- Aakhri line me kabhi do barabar padosi nahi hote. Ye bas rukne ka niyam hai, par ye har step par stack ka invariant bhi hai, isiliye stack chalta hai.
- Kul wajan kabhi nahi badalta: `x` aur `x` ko `2x` me goondhna jod wahi rakhta hai. To output ka jod hamesha input ke jod ke barabar hai. Ye muft ka check hai.
- Sirf do ki ghaat ke saath, process binary me numbers jodne jaisa hai, ek bit ek baar, par sirf padosiyon ke beech.
- Jawab kram par nirbhar hai: `3 3 3` aur wahi gole alag niyam ke saath alag lines dete hain. Jo problem kram tay na kare uske kai sambhav jawab honge.
- Stack ye dekhne ka bhi tez tareeka hai ki process hamesha rukta hai: har goondhna ek gola hatata hai, to wo `n` se kam hain.

### Aisa niyam jahan stack fail hota

Ye dekhna madad karta hai ki ye chaal kab **nahi** chalti, taaki tum ise aankh band karke use na karo. Maan lo niyam ho "sabse **bade** wajan wala barabar padosi pair pehle goondho", sabse left nahi. `2 2 4 4` lo. Sabse bada barabar pair `4 4` hai, jo `8` banta hai, `2 2 8` deta hai, aur phir `2 2` `4 8` deta hai. Sabse-left niyam, aur stack, `4 4 4` aur phir `8 4` dete hain. Lines alag hain. Sabse-bade-pehle niyam me right ka pair apne left ke pair se **pehle** chuna ja sakta hai, to left hissa kabhi "tay" nahi hota, aur stack ka proof toot jaata hai. Kisi bhi naye niyam ka surakshit test brute force hai: seedha process likho aur hazaaron random lines par compare karo. (Dilchasp baat, "sabse chhota pehle" niyam humne jo bhi chhoti lines aazmaayi un sab par sabse-left niyam se milta hai, par test proof nahi hai, to use apna tark chahiye.)

### Kisi bhi jawab ke tez checks

- **Jod check.** Print hue wajanon ka jod input wajanon ke jod ke barabar hona chahiye.
- **Koi barabar padosi nahi.** Print hui line me koi do barabar padosi nahi hone chahiye.
- **Ginti check.** Bache golon ki ginti kam se kam 1 aur zyada se zyada `n` hai.
- **Chhoti lines.** 6 tak lambai aur 1 se 4 tak wajan wali saari lines par brute force se compare karo. Ye sirf kuch hazaar hain.

### Hamare anti tests kaise bane hain

- **Odd line, phir 2s**: bina barabar padosiyon ke 100000 chhote odd gole, phir `2` ke 100000 gole. Seedhe process ka har goondhna apna scan left sire se shuru karta hai aur poore odd hisse ke paar chalta hai. Lagbhag `10^10` steps: TLE.
- **2s, phir odd line**: goondhne aage hote hain, aur vector ke beech se erase har baar lamba odd hissa khiskaata hai.
- **Saare `10^6`**: sab kuch `10^6` guna do ki badi ghaaton me goondha jaata hai, `2^31` se bahut upar. Ye `int` wajan tod deta hai.
- **Kai chhote wajan** (1 se 3): dono dishaon me hazaaron chhoti chains, "ek baar goondho" bug ke against.

### Apna code kaise test karo

8 lines me brute force likho, bilkul statement jaisa. Phir use apne stack se 1 se 6 lambai aur 1 se 4 wajan wali har line par compare karo. Agar dono milte hain, to apne bade tests me jod check jodo: ye overflow turant pakadta hai, kyunki ghooma hua wajan jod badal deta hai.

### Aam galtiyan

Inme se zyaadatar process ko jaldi me padhne se aati hain.

- `while` ki jagah `if`: koi chain nahi.
- Right se chalana: galat pair pehle jaata hai.
- `int` wajan.
- Poori line dobara scan karna, ya array ke beech se erase karna: sahi, par bahut dheema.
- Barabar gole goondhna jo padosi nahi hain.
- Sirf ginti print karna, ya bina ginti ke line.

### Hamare tests ke edge cases

Ek gola, do barabar gole, do alag gole, `3 3 3` (sabse-left niyam), chaar aur chhah barabar gole, right ki taraf aur wapas left ki taraf chains, bina barabar padosiyon ki line, ek line me do chains, goondha gola jo apne right ke barabar gole se milta hai, lambi seedhi `1 1 2 4 8 ...`, lines jo ek bahut bade gole par khatam hoti hain, aur seedhe process ke against do anti lines.

### Asli duniya me ye kahan dikhta hai

Barabar padosiyon ko milana un games me dikhta hai jo tiles ko saath khiskaate hain, un memory systems me jo ek size ke do khaali blocks ko ek bade block me jodte hain, aur har us log ya list me jo dohraaye padosiyon ko compress karti hai. Aam seekh ye hai ki "stable hone tak milate raho" wala process aksar stack ke saath ek left-se-right pass me chal sakta hai, bas milana sirf sabse naye items par asar kar sake.

### Interview follow-ups

- "**Sabse right** pair pehle goondho." Wahi stack right sire se chalao aur nateeja ulta karo.
- "Teen barabar padosiyon ko teen gune wajan ke ek gole me goondho." Stack par `(weight, count)` rakho: barabar wajan ko count me push aur merge karo, aur jab count 3 ho, to pop karke tigune wajan ka push karo.
- "Ye bhi print karo ki kitni baar goondhna hua." Unhe `while` loop me gino. Ye hamesha `n - k` hai, jo gole gayab hue.
- "Gole ek-ek karke aate hain, aur har ek ke baad line ki lambai print karo." Stack pehle se gole ek-ek karke process karta hai; har push ke baad `len(st)` print karo.
- "Do gole tab goondhe jaate hain jab unke wajan me zyada se zyada `d` ka farak ho." Ab nateeja upar ke do se zyada par nirbhar hai, aur goondhne ka kram bhi milaaye gaye wajan badal sakta hai. Stack wale idea par bharosa karne se pehle naya proof chahiye.

**Reflection: sabse-left niyam wala "stable hone tak dohraao" process aksar left se right tay hota hai. Tay hissa ek stack hai, har badlav uske top par hota hai, aur har gole ko ek baar andar aur ek baar bahar ginne se dikhta hai ki poora run O(n) hai.**
