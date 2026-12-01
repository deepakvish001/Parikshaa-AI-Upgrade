## Samasya

**Teen commands wala ek terminal chalao: `cd <path>` (names, `.`, `..` ke saath, absolute ya relative), `cd -` (aakhri `cd` se pehle wale folder me wapas) aur `pwd` (abhi ka folder print karo). Paths bahut gehre ho sakte hain, isliye koi command poora path copy nahi kar sakta.**

```text
Input                    Output
10                       /
pwd                      /home/meena/notes
cd /home/ravi            /home/ravi
cd ../meena/./notes      /
pwd                      /home/ravi
cd -
pwd
cd ../../..
pwd
cd -
pwd
```

`/home/ravi` se `..` `/home` par jaata hai, phir `meena` aur `notes` neeche jaate hain. `cd -` `/home/ravi` par lautta hai. Teen `..` root tak pahunch kar wahin rukte hain. Aakhri `cd -` `/home/ravi` par lautta hai.

## Samasya samjho

Turant code par mat koodo. `..` wale path ko saral karna stack ki ek classic exercise hai: name push karta hai, `..` pop karta hai. Yahan naya hissa `cd -` hai, jise **pichhla** folder bhi chahiye. Us pichhle folder ko hum kaise rakhte hain, wahi tay karta hai ki hal tez hai ya dheema.

> **Note:** Interview me "in commands ko chalao" wali samasya me hamesha ek mehnga operation chhupa hota hai. Jaldi khud se poochho: "kaunsa command, seedhe tareeke se, apne input ke size se zyada kharch karta hai?" Yahan wo `cd -` ke liye purana path yaad rakhna hai.

Chalo statement ko uske **key hisson** me todte hain:

- Abhi ka folder ek **root se path** hai, jaise `/home/ravi`.
- `/` se shuru hone wala path **absolute** hai (root se shuru); warna **relative** (abhi ke folder se shuru).
- Name **neeche** jaata hai, `..` **upar** jaata hai, `.` **wahin** rehta hai.
- Root par `..` root par hi **rehta** hai.
- `cd -` us folder me jaata hai jisme hum **aakhri `cd` se pehle** the, aur wo `cd -` khud bhi ek `cd` ginta hai. To `cd -`, `cd -` wapas le aata hai.
- Shuru me abhi ka aur pichhla dono folder **`/`** hain.
- `pwd` poora path print karta hai; root `/` ki tarah print hota hai.

Koi logic likhne se pehle, chalo un functions ka dhaancha likh lete hain jinhe hum bharenge:

```cpp
void changeDir(const string& path);   // cd <path> or cd -
string printDir();                     // pwd
// state: the current folder and the previous folder
```

Har line abhi nahi pata. Par ye pata hai ki state ke do tukde hain, "main kahan hoon" aur "main kahan tha", aur dono ko save aur swap karna sasta hona chahiye.

### Input ke baare me sawaal

- Kya path sirf `/` ho sakta hai? **Haan**: matlab root.
- Kya path ke beech me `..` aur `.` ho sakte hain, jaise `/a/b/../c`? **Haan.**
- Kya `..` root se upar ja sakta hai? **Nahi**, wo root par rehta hai.
- Kya folders ka hona zaroori hai? **Nahi**: har naam wala folder maujood hai.
- Kya khaali hisse ho sakte hain, jaise `a//b`, ya ant me `/`? **Nahi.**
- Path kitna gehra ho sakta hai? **40000 se zyada folders.**
- Kitne commands? **100000 tak.**

### Output ke baare me sawaal

- `pwd` kul kitna print karta hai? **Zyada se zyada 500000 characters.** To print karna kabhi dheema hissa nahi; khatra `cd` me hai.
- Root par `pwd` kya print karta hai? **`/`.**

> **Note:** "Zyada se zyada 500000 characters print" samasya ka ek waada hai: ek `pwd` lamba ho sakta hai, par lambe wale kam hi hain. Iska matlab hai ki `pwd` me hum poora path chal sakte hain. Har `cd` me poora path nahi chal sakte.

### Commands stack operations ki tarah

`cd -` ke baare me sochne se pehle, path ke har hisse ko names ke stack par ek operation ki tarah likhna madad karta hai:

| part | stack operation | example from `/home/ravi` |
|---|---|---|
| aage ka `/` | stack khaali karo | `/x` se `/x` |
| ek name | use push karo | `notes` se `/home/ravi/notes` |
| `.` | kuch nahi | `/home/ravi` hi rehta hai |
| `..` | pop, agar khaali na ho | `/home` deta hai |

To `cd -` ke bina ye shuddh stack simulation hai, aur har `cd` apne path ki lambai jitna kharch karta hai. Ye table yaad rakho: tez hal bhi yahi chaar kaam karta hai, bas ek alag tarah ke stack par.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
cd /home/ravi, cd ../meena/./notes, pwd     ->  /home/meena/notes
```

**Kyun ye example?** Ye path ka stack wala swabhav dikhata hai. Path `[home, ravi]` ek stack hai: `..` `ravi` ko pop karta hai, `meena` aur `notes` push hote hain, `.` kuch nahi karta.

```text
cd a/b/c, cd /x, cd -, pwd, cd -, pwd       ->  /a/b/c  then  /x
```

**Kyun ye example?** `cd -` ko "abhi" aur "pichhla" **swap** karna chahiye. Pehla `cd -` wapas `/a/b/c` jaata hai; doosra wapas `/x`. Agar `cd -` abhi wala yaad rakhe bina sirf pichhle folder par jaata, to doosra `cd -` `/a/b/c` me hi rehta.

```text
cd .., pwd                                  ->  /
```

**Kyun ye example?** Root par `..`. Wahan names ka stack khaali hai, aur khaali stack se pop nahi hona chahiye. Niyam kehta hai: wahin raho.

Haath se chalane ke liye hum pehla sample lenge: isme absolute aur relative paths, `.`, root se aage `..`, aur do `cd -` hain.

Kuch observations:

- `cd -` ke bina abhi ka folder names ka stack hai, aur har `cd` sirf apne path ki lambai jitna kharch karta hai.
- `cd -` ko naya stack banne ke baad purana stack chahiye. Agar dono stacks alag lists hain, to purane ko badalne se pehle **copy** karna padega.
- Par purana aur naya path lagbhag ek jaise hain: 40000 gehre folder se `cd x` sirf top badalta hai. Ek badalne ke liye 40000 names copy karna hi barbaadi hai.
- Jo paths ek hi shuruaat share karte hain wo uski **storage** share kar sakte hain, agar top ke neeche kabhi kuch na badle. Stack me top ke neeche kuch nahi badalta.

### Brute force

Sabse seedha idea path ko names ki list ki tarah rakhta hai, aur har `cd` se pehle use `prev` me copy karta hai.

```python
new = [] if path.startswith("/") else list(cur)   # copy
for part in path.split("/"):
    if part in ("", "."):  continue
    if part == "..":       if new: new.pop()
    else:                  new.append(part)
prev, cur = cur, new
```

Tab `cd -` do lists ka sasta swap hai. Ye sahi hai, aur hamara brute solution theek yahi karta hai. Par copy `list(cur)` poori gehrai jitna kharch karti hai. Hamara anti test pehle 40000 folders neeche jaata hai aur phir lagbhag 100000 chhote moves karta hai: `cd x`, `cd ..`, `cd -`. Har ek lagbhag 40000 names copy karta hai, to kul lagbhag `4 · 10^9`: bahut zyada dheema.

Kya `cur` ko jagah par badal kar copy bacha sakte hain? Tab purana path kho jaata hai, aur `cd -` wapas nahi ja sakta. Hum sirf "kya badla" rakh kar `cd -` ke liye use ulat sakte the, par `cd -` ke baad aur moves aur aur `cd -` aa sakte hain, aur hisaab jaldi ulajh jaata hai. Hume kuch saral chahiye: **do paths jinhe kabhi copy na karna pade**.

Ye dekhna kaam ka hai ki copy itni zaroori kyun lagti hai. List ke saath `cur` aur `prev` memory me do alag objects hain. `prev` ko purane `cur` jaisa banana jabki `cur` badalta rahe, iska matlab hai ki `prev` ki **apni** storage ho, aur us storage ko bharna gehrai jitna kharch karta hai. Bachne ka ek hi raasta hai ki dono paths storage share karein, aur sharing tabhi surakshit hai jab koi bhi taraf shared hissa kabhi na badle. List jagah par badalti hai (`pop` sach me aakhri name hata deta hai), isliye lists share nahi kar sakti. Hume aisa stack chahiye jiska pop kuch nasht na kare.

### Optimal

Ye raha key idea. Kabhi bhi gaye har folder ko ek **frame** ki tarah rakho: ek name aur uske **parent** frame ka link. Frame 0 root hai; uska parent khud wahi hai. Frames banne ke baad **kabhi nahi badalte**.

```text
frame   name     parent
0       (root)   0
1       home     0
2       ravi     1
3       meena    1
4       notes    3
```

Ab directory sirf **ek number** hai: uske top frame ka index. `/home/ravi` frame 2 hai, kyunki 2 se parents ke saath chalne par `ravi`, `home`, root milte hain. `/home/meena/notes` frame 4 hai. Dono frame 1 (`home`) share karte hain: kuch do baar store nahi hota.

Ye linked list ki tarah likha stack hai, jahan har frame apne neeche wale ki taraf ishaara karta hai. Lesson ne array par stack banaya tha; ye doosra classic tareeka hai, aur isme ek khaas taakat hai: **kai stacks apne neeche ke hisse share kar sakte hain**, kyunki top ke neeche ka frame koi kabhi nahi badalta.

Ab commands aasaan hain:

- **`cd <path>`:** agar path `/` se shuru ho to `node = 0` se, warna `node = cur` se shuru karo. Har hisse ke liye: name ek naya frame `(name, node)` banata hai aur `node` ko us par le jaata hai (push); `..` `node = parent[node]` karta hai (pop, aur root wahin rehta hai kyunki wo apna parent khud hai); `.` kuch nahi karta. Ant me `prev = cur` aur `cur = node`.
- **`cd -`:** `cur` aur `prev` swap karo. Do numbers, `O(1)`.
- **`pwd`:** `cur` se root tak `parent` ke saath chalo, names jamaa karo, aur unhe ulte kram me `/` se jodkar print karo; ya root ke liye `/`.

Python me core ye hai:

```python
def change_dir(path):
    global cur, prev
    if path == "-":
        cur, prev = prev, cur
        return
    node = 0 if path.startswith("/") else cur
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if part == "..":
            node = parent[node]
        else:
            name.append(part)
            parent.append(node)
            node = len(name) - 1
    prev, cur = cur, node
```

`..` wala "pop" dekho: hum kuch delete nahi karte. Bas ek frame neeche khade ho jaate hain. Upar wala frame abhi bhi hai, aur wo abhi bhi `prev` ka top ho sakta hai. Yahi `cd -` ko muft banata hai.

Chalo pehle sample par ise haath se chalate hain. Table frames ko bante kram me dikhati hai; `cur` aur `prev` frame numbers hain.

```text
command                  frames created            node walk          cur  prev  output
pwd                                                                   0    0     /
cd /home/ravi            1 home(0), 2 ravi(1)      0 -> 1 -> 2        2    0
cd ../meena/./notes      3 meena(1), 4 notes(3)    2 -> 1 -> 3 -> 4   4    2
pwd                                                                   4    2     /home/meena/notes
cd -                                               swap               2    4
pwd                                                                   2    4     /home/ravi
cd ../../..                                        2 -> 1 -> 0 -> 0   0    2
pwd                                                                   0    2     /
cd -                                               swap               2    0
pwd                                                                   2    0     /home/ravi
```

Output expected wala hi hai. Kadam `cd ../meena/./notes` dekho: `..` frame 2 se frame 1 par gaya bina frame 2 delete kiye, to `prev = 2` ka matlab ab bhi `/home/ravi` hai, aur pehla `cd -` do numbers swap karke wahan laut sakta hai. `cd ../../..` dekho: teesra `..` frame 0 par hai, jiska parent 0 hai, to wo root par rehta hai.

> **Note:** Ek folder name kai frames me aa sakta hai: agar student `notes` me jaaye, wapas upar aaye, aur phir `notes` me jaaye, to doosri baar naya frame banta hai. Ye theek hai. Same name aur same parent wale do frames same path print karte hain. Hume directories compare nahi karni, sirf print karni hain, to duplicates thodi memory lete hain aur kuch nahi.

**Ye sahi kyun hai?** Daawa: har pal `cur` se parents ke saath chalna abhi ka folder print karta hai, aur `prev` se chalna pichhla. Shuru me dono frame 0, root, hain. `node` se name wala kadam ek frame banata hai jiska parent `node` hai, to uska path `node` ka path plus name hai: push. `..` wala kadam `parent[node]` par jaata hai, jiska path `node` ka path bina aakhri name ke hai, ya root agar `node` root hai: aisa pop jo root se neeche nahi ja sakta. Kyunki frames kabhi nahi badalte, `cur` aur `prev` ke paths khud nahi badalte; sirf `cur` aur `prev` ko naya assign karna unhe badalta hai. `cd` `prev = cur` aur `cur = node` assign karta hai, aur `cd -` unhe swap karta hai, theek jaisa statement kehta hai.

**Kitna kaam?** `cd` apne path ke har hisse par ek kadam karta hai, to uski keemat apne command ki lambai hai. `cd -` `O(1)` hai. `pwd` folder ki gehrai jitna kharch karta hai, jo uske print ki lambai hai, aur samasya kul zyada se zyada 500000 printed characters ka waada karti hai. To kul `O(input + output)` hai, paths chahe jitne gehre hon.

**Sharing surakshit kyun hai?** Sharing tab bigadti hai jab ek maalik kuch badal de jo doosra abhi use kar raha ho. Yahan kabhi kuch nahi badalta: frame ek baar, bante waqt, likha jaata hai, aur uske baad sirf padha jaata hai. `cur` aur `prev` ek hi chain me ishaara kar sakte hain, baad ka `cd` dono me se kisi par bhi frames jod sakta hai, aur isme se kuch bhi kisi maujood frame number ka matlab nahi badal sakta. Ye "ek baar likho, phir sirf padho" niyam hi poora suraksha tark hai, aur interview me zor se kehne layak hai: "frames immutable hain, isliye do directories unhe share kar sakti hain".

#### Ek galat mod: root par pop

Names ki list ke saath `..` `pop()` hai. Root par list khaali hai, aur Python me `pop()` error deta hai; C++ me khaali `vector` par `pop_back()` undefined behaviour hai, aur Java me khaali `ArrayDeque` par `pop()` exception phenkta hai. Statement kehta hai root par `..` root par rehta hai. **Seekh: har pop ko "kya ye khaali hai?" check chahiye, jab tak structure khaali hona namumkin na bana de, jaise hamara root jo apna parent khud hai.**

#### Ek galat mod: `cd -` jo `prev` nahi badalta

```text
cd /p, cd /q, cd -, cd -, pwd
correct:   cd - -> /p (prev = /q),  cd - -> /q          prints /q
wrong:     cd - -> /p (prev stays /p), cd - -> /p      prints /p
```

Statement kehta hai `cd -` khud ek `cd` hai, to use "pichhla" us folder ko banana chahiye jise wo chhod raha hai. **Seekh: `cd -` ek swap hai, sirf move nahi.**

#### Ek galat mod: aage ka `/` bhool jaana

Agar har path abhi ke folder se shuru ho, to `/lab` se `cd /home` `/lab/home` par jaata hai. Aage ka `/` root se dobara shuru karna chahiye. **Seekh: path kya kehta hai padhne se pehle padho ki wo kahan se shuru hota hai.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya frame 0 root hai, `parent[0] = 0` ke saath? Haan, to root par `..` wahin rehta hai.
- Kya `/` se shuru hone wala path frame 0 se, aur baaki har path `cur` se shuru hota hai? Haan.
- Kya khaali hisse (aage ke `/` se) aur `.` chhode jaate hain? Haan.
- Kya name hamesha `node` ke upar ek **naya** frame banata hai, kabhi purana nahi badalta? Haan.
- Kya `cd` `cur = node` se pehle `prev = cur` karta hai? Haan.
- Kya `cd -` ek swap hai? Haan.
- Kya root ke liye `pwd` `/` print karta hai? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha: directory ek number hai, aur frames share hote hain kyunki wo kabhi nahi badalte. Paanchon languages me har reference do badhte arrays ke aas-paas wahi teen chhote functions hai.

## Jaancho aur seekho

Chalo pehle sample par code ko chalte dekhte hain. Har `cd`, `cd -` aur `pwd` ek frame hai. `name` aur `parent` arrays ko badhte, aur `cur` aur `prev` ko frame numbers ke beech hilte dekho.

[[visual:lab-terminal-dry-run]]

### Time complexity kya hai?

`cd` apne path ke hisson jitna kharch karta hai, `cd -` `O(1)`, aur `pwd` jitni gehrai print karta hai utna. Time complexity `O(input size + output size)` hai: zyada se zyada lagbhag `9 · 10^5 + 5 · 10^5` steps. Copy karne wala brute force iske upar har `cd` par `O(depth)` kharch karta hai, hamare anti tests par lagbhag `4 · 10^9`.

### Space complexity kya hai?

Input ke har name ka ek frame, to `O(input size)`. Frames kabhi free nahi hote, tab bhi jab koi directory unhe use na kare. Zyada se zyada 900 KB input ke saath ye kuch laakh frames hain, jo theek hai. (Asli shell bina use ke frames free karta; reference counting aam auzaar hai.)

### Dilchasp observations

- Ye ek **persistent stack** hai: stack ka har version kaam ka rehta hai, kyunki push naya frame banata hai aur pop sirf pointer hilata hai. "Pehle ke version par wapas jao" ko sambhaalne ka saaf tareeka persistent structures hain.
- Frames ka tree disk ka folder tree nahi hai. Do frames ek hi folder ke liye ho sakte hain. Hamare frames pushes ka itihaas hain, tree jaise dikhte hain kyunki ek hi frame se hue pushes shaakhaon me bant-te hain.
- `cd -` parcel-pile samasya ke undo jaisa hai, par sirf ek kadam ki yaad aur badlaavon ke stack ki jagah ek swap ke saath. Wahan undo ko har badlaav yaad rakhna tha, kyunki undo chain me chalte hain; yahan `cd -` do jagahon ke beech toggle karta hai, to do numbers kaafi hain.
- Yahi idea, parent links wale nodes aur abhi wale ka pointer, version control systems me commit history rakhne ka tareeka hai, aur undo trees wale text editors ka bhi.

### Aam galtiyan

- Har `cd` par poora path copy karna: sahi par har baar `O(depth)`.
- Bina check root par pop karna.
- `cd -` jo pichhla folder nahi badalta.
- Absolute paths ko relative maanna.
- `.` ko folder name maan kar push karna.
- Root ke liye `/` ki jagah khaali line print karna. Names ki khaali list ka join khaali string hai, to root ko apna case chahiye, ya hamesha print hone wala aage ka `/`.
- C++ ya Java me commands `>>` / `next()` se padhna aur `cd` aur uske path ka rishta kho dena: poori lines padho.
- `pwd` ko aage se baar-baar string jodkar banana (`"/" + name + path`), jo gehre paths par quadratic hai; names jamaa karo aur ek baar join karo.

### Hamare tests kaun se edge cases check karte hain

Root par `pwd`, root par `..`, pehle command ke roop me `cd -`, lagaatar do `cd -`, folder ke andar se absolute path, root se aage bahut se `..` aur wapas, har jagah `.`, absolute path ke andar `..`, akela path `/`, sabse lambe folder names, aur 40000 se zyada gehre paths jinke baad lagbhag 100000 chhote moves.

### Ek lamba haath ka run: `..` ke baad `cd -`

Jis case par log sabse zyada shak karte hain wo hai "`..` ne folder delete kar diya, to `cd -` usme wapas kaise jaayega?". `cd a/b`, `cd ..`, `cd -`, `pwd` lo:

```text
command    frames             node walk        cur  prev
cd a/b     1 a(0), 2 b(1)     0 -> 1 -> 2      2    0
cd ..                         2 -> 1           1    2
cd -                          swap             2    1
pwd                                                         prints /a/b
```

`..` sirf frame 2 se frame 1 par gaya. Frame 2 (`b`, parent 1) abhi bhi arrays me hai, aur `prev = 2` abhi bhi uski taraf ishaara karta hai. Names ki list ke saath `..` sach me `b` hata deta, aur use wapas laane ke liye wahi copy chahiye hoti jisse hum bach rahe hain.

### Ek gehra test, frames ki nazar se

Hamara anti test ek `cd` se shuru hota hai jo 40000 folders neeche jaata hai. Wo frames 1 se 40000 banata hai, har ek agle ka parent. Phir `cd p`, `cd ..`, `cd -` jaise commands aate hain. `cd p` `cur` ke upar ek frame jodta hai; `cd ..` ek kadam neeche jaata hai; `cd -` swap karta hai. Inme se koi bhi neeche ke 40000 frames ko nahi chhoota. Lists ke saath inme se har command pehle 40000 names copy karta. Yahi farak, 1 kadam banaam 40000 kadam, 100000 baar dohraaya gaya, is samasya ki poori kahani hai.

### Memory me arrays kaise dikhte hain

C++, Java, C aur JavaScript me frames do parallel arrays me rehte hain, bilkul lesson ke array wale stack ki tarah, ek farak ke saath: hum unhe kabhi chhota nahi karte.

```text
index    0     1      2      3       4
name     ""    home   ravi   meena   notes
parent   0     0      1      1       3
cur = 2, prev = 4
```

Push har array me ek cell jodta hai. Pop koi array nahi badalta; wo sirf `node` ko `parent[node]` par le jaata hai. To arrays sirf badhte hain, input ke har folder name par ek cell. C reference to saare names ek bade character pool me rakhta hai aur har frame ke liye rakhta hai ki uska name kahan shuru hota hai aur kitna lamba hai, taaki koi chhoti strings allocate na hon.

### Commands padhna

Har command ek poori line hai, aur path me kabhi space nahi hota, to sabse saral surakshit tareeka line-line padhna hai: `pwd` poori line hai, aur `cd` ke liye path pehle teen characters `cd ` ke baad ka sab hai. Path ko `/` par todne se absolute path ka pehla hissa khaali milta hai, jise hum `.` ki tarah chhod dete hain. C++ me references `getline` use karte hain; Java me `BufferedReader.readLine`; C me `fgets` (aur aakhri newline haath se hataya jaata hai). Shabd-shabd padhna bhi yahan chalta, par line padhna `cd` aur uske path ko bina soche saath rakhta hai.

### Khud test karo: ek stress test

Frame wale hal ko list-copy wale brute force se hazaaron chhoti random command lists par milao: do ya teen folder names, bahut se `..`, `.` aur `cd -`, aur har command ke baad ek `pwd`. Chhote tests fail hone wale case ko frames, `cur` aur `prev` ki table se trace karna aasaan banate hain. Pakka karo ki tumhara generator root par `..` aur lagaatar kai `cd -` banaye; is samasya ke galat mod inhi do jagahon par rehte hain.

### Tests kaise bane

Generator har command ko apne frames par dohraata hai, to use har `pwd` ki print lambai pata hoti hai aur jab total 500000 characters paar karta to wo `pwd` chhod deta hai. Modes absolute aur relative paths ke random mix, root par bahut se `..`, `cd -` ki lambi lines (update bhoolne wale `cd -` ko pakadne ke liye), zyaadatar absolute paths (aage ka `/` bhoolne ko pakadne ke liye), aur copy ke anti test ke roop me deep mode banate hain.

### Khud jaancho

Inhe frames, `cur` aur `prev` ke saath trace karo, `/` se shuru karke:

```text
cd x/y, cd -, cd -, cd ../z, pwd           ->  /x/z
cd /, cd .., cd -, pwd                     ->  /
```

Pehle me do `cd -` tumhe wapas `/x/y` le aate hain, phir `..` `x` par jaata hai aur `z` uske upar ek frame jodta hai. Doosre me har folder root hai: `cd -` frame 0 ki do copies swap karta hai.

### Asli folder tree kyun nahi banate?

Ek swabhavik vikalp disk ka folder tree banana hai: har folder child names se child folders ka ek map rakhta hai, aur `cd name` child ko dhoondhta hai (zaroorat ho to banata hai). Ye bhi chalta hai, aur hash map ke saath har kadam `O(1)` hai. Ye duplicate frames se bhi bachata hai. Par isme har folder ka ek map chahiye, jo zyada memory aur zyada code hai, aur ye samasya kabhi nahi poochhti "kya ye wahi folder hai?". Hamare frames maps chhod dete hain: name hamesha naya frame banata hai. Saada version chuno jab tak follow-up ko asli folders na chahiye hon, jaise `mkdir` command ya "kitne alag folders dekhe gaye?" jaisa sawaal.

### Agar `cd -` zyada yaad rakhta to?

Hamara `cd -` theek ek folder yaad rakhta hai. Asli shells me folders ka ek stack bhi hota hai (`pushd` aur `popd`). Frames ke saath aisa stack bhi sasta hai: wo frame numbers ka stack hai, har entry ek int, aur abhi ke folder ko push karna kabhi path copy nahi karta. Yahi aam seekh hai: jab directory ek number hai, to directories ka koi bhi itihaas bas numbers ki list hai. Mehnga hissa, path, shared frames me ek baar store hota hai.

### Interview follow-ups

- "`mkdir` bhi sambhaalo aur gaayab folder me `cd` fail karo." Tab frames asli folders hone chahiye: har folder ke children ka map rakho, aur hilne se pehle name dhoondho.
- "`cd -N` sambhaalo, itihaas me N kadam peeche." Dekhe gaye frame numbers ka stack (ya list) rakho; har entry ek int hai, to sasta rehta hai.
- "Path ko kisi doosre folder ke relative print karo." Dono ko unke sabse neeche ke common frame tak upar chalao; iske liye gehraiyan chahiye, ya ek path ke frames ka set.
- "Jin frames ko koi use nahi karta unki memory free karo." Frames par reference counting: frame tab free hota hai jab koi directory aur koi child uski taraf ishaara na kare.
- "Symbolic links sambhaalo." Link ek name ko doosre path se badalta hai; walk ko link ke target se dobara shuru karna padta hai, aur loops sambhav ho jaate hain.

**Reflection ek naye idea ko purane se jodta hai: lesson ne array par stack banaya, jahan pop top ko saaf karta hai; yahan stack aise linked frames se bana hai jo kabhi nahi badalte, to pop sirf pointer hilata hai, aur purana top un sab ke liye zinda rehta hai jo abhi bhi uski taraf ishaara karte hain. Yahi ek chunaav "`cd -` ke liye copy save karo" ko "ek number save karo" me badal deta hai.**
