## Samasya

**Jumps ek-ek karke aate hain. Har naya jump board ki har sabse nayi entry mitata hai jo usse lambi nahi hai, aur phir board par likha jaata hai. Kul mitaayi gayi entries, ek jump dwara sabse zyada mitaayi gayi, aur ant me bachi entries print karo.**

```text
Input                          Output
6                              5 3 1
420 380 400 400 350 450
```

Pehla 400 380 mitata hai, doosra 400 barabar wala 400 mitata hai, aur 450 350, 400 aur 420 mitata hai. Yaani `1 + 1 + 3 = 5` mitaayi, ek jump se zyada se zyada 3, aur sirf 450 bachta hai.

## Samasya samjho

Seedha code par mat kudo. Niyam ek loop ke andar loop hai, aur aise code par har koi pehla sawaal poochhta hai "kya ye `O(n^2)` nahi hai?". Hum is sawaal ka jawab ginti se denge, andaaze se nahi.

> **Note:** Interview me jab `for` ke andar `while` dikhe, to aadat se dono loop sizes ka guna mat karo. Poochho ki andar wala loop kya **khatam karta hai**. Agar wo aisi cheezein hatata hai jo kabhi wapas nahi aatin, to andar wala loop cheezon ki kul ginti se seemit hai, har step par `n` se nahi.

Statement ko uske **key parts** me todte hain:

- Board **sabse nayi** entry se padha jaata hai. Sirf sabse nayi entry mitaayi ya dekhi ja sakti hai. Ye ek **stack** hai.
- Naya jump `h` entries tab tak mitata hai **jab tak** sabse nayi wali **lambi nahi** hai: chhoti **ya barabar**.
- Mitaana pehli aisi entry par rukta hai jo `h` se **strictly lambi** ho, ya jab board khaali ho jaaye.
- Phir `h` hamesha sabse nayi entry ki tarah likha jaata hai.
- Hum teen numbers print karte hain: mitaane ka **jod**, ek jump ke mitaane ka **maximum**, aur board ka **final size**.

Koi bhi logic se pehle, us function ka shape likhte hain jise hum bharenge:

```python
def add_jump(h):
    # wipe the newest entries that are <= h,
    # write h,
    # return how many were wiped
    ...
```

Main program phir ise har jump ke liye bulaata hai aur total aur maximum rakhta hai.

### Input ke baare me sawaal

- Kya do jumps barabar ho sakte hain? **Haan**, aur barabar entry **mitaayi jaati hai**. Heights sirf 900 tak hain, to barabar jumps aam hain.
- Kya sirf ek jump ho sakta hai? **Haan.** Kuch nahi mitta, aur board par 1 entry hai.
- Kitne jumps? **`10^5` tak.**

### Output ke baare me sawaal

- Kya total 0 ho sakta hai? **Haan**, jab jumps sirf ghatein. Tab jawab `0 0 n` hai.
- Total kitna bada ho sakta hai? Zyada se zyada `n - 1`, kyunki aakhri likhi entry kabhi nahi mitti. Normal integer kaafi hai.
- Kya final size ka total se rishta hai? Hum dekhenge ki hai, aur wo ek achha check hai.

### Board ke baare me sawaal

- Kya board kisi kram me rehta hai? **Haan.** Sabse purani entry se sabse nayi tak, wo strictly ghatta hai. Naya jump apne se lambi na hone wali har cheez mitata hai, to likhe jaane ke baad uske upar sab strictly lamba hai.
- Kya mitaayi entry wapas aa sakti hai? **Nahi.** Wo hamesha ke liye gayi. Yahi ek sach hume speed dega.

### Tareeke ke baare me sawaal

- Kya jaanna hai ki jump **kaunsi** entries mitata hai? **Nahi**, sirf kitni. Par zinda entries rakhni padengi, kyunki baad ke jumps unse compare karte hain.
- Kya hum jumps sort kar sakte hain? **Nahi.** Jumps ka kram hi poori kahani hai: jump sirf apne se pehle likhi entries mita sakta hai.
- Kya ek slow jump problem hai? **Nahi**, agar saare jumps par kul kaam chhota hai. Hum wo total ginenge.

Kaam ko apne shabdon me dobara kehte hain: **ek stack simulate karo jahan har nayi value har us top value ko pop karti hai jo usse badi nahi, aur pops batao: unka jod, unka sabse bada ek batch, aur kya bacha.** Simulation imaandaar hai; hamara kaam ye pakka karna hai ki wo extra kaam na kare.

Ab hum input aur output samajh gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain. Board ko hum sabse purani entry se sabse nayi tak likhte hain, to **aakhri** number wo hai jise naya jump dekhta hai.

```text
jumps: 500 400 300 200 100
board: 500 -> 500 400 -> 500 400 300 -> ... -> 500 400 300 200 100
wiped: 0 0 0 0 0           answer: 0 0 5
```

**Kyun ye example?** Ye "khaali" case hai: har jump sabse nayi entry se chhota hai, to kabhi kuch nahi mitta aur board sab kuch rakhta hai.

```text
jumps: 100 100 100 100 100
board: 100 -> 100 -> 100 -> 100 -> 100     (each 100 wipes the one before)
wiped: 0 1 1 1 1           answer: 4 1 1
```

**Kyun ye example?** Ye barabari ka niyam hai. Agar hum sirf **strictly** chhoti entries mitaate, to board paanch 100s tak badhta aur jawab `0 0 5` hota.

```text
jumps: 510 505 500 495 490 485 480 600
board after 480: 510 505 500 495 490 485 480
600 wipes all seven
answer: 7 7 1
```

**Kyun ye example?** Ye doosra sample hai, aur ye ek **mehenga** jump dikhata hai: 600 ek saath 7 entries mitata hai. `while` ki jagah `if` wala hal sirf 480 mitaata.

Kuch observations:

- Har jump **ek baar likha** jaata hai.
- Har entry **zyada se zyada ek baar mitti** hai: mitne ke baad wo chali jaati hai.
- To kul mitaayi entries zyada se zyada jumps ki ginti hain. Asal me har jump ya to ant me board par hai ya ek baar mita, to **kul mitaayi = n - final size**.

### Brute force

Ek pehla idea jo bahut log likhte hain: kabhi sach me kuch delete mat karo. Jumps ki poori history ek flag "abhi board par" ke saath rakho. Naye jump ke liye sabse nayi entry se peeche chalo, mitaayi entries chhodo, lambi na hone wali zinda entries mitao, aur pehli lambi zinda entry par ruko.

```python
j = len(hist) - 1
while j >= 0:
    if alive[j]:
        if hist[j] <= h:
            alive[j] = False; removed += 1
        else:
            break
    j -= 1
```

Ye sahi hai, aur chhote tests ke liye achha checker hai. Par dekho ye chalna kya paar karta hai: **mitaayi** entries bhi. Wo history se kabhi hatti nahi, to jamaa hoti jaati hain, aur baad ke chalne unhe phir paar karte hain. `900` ke baad `5 6 5 6 ...` lo. Har `6` apne pehle ka `5` aur pichhla `6` mitata hai; ye pata karne ke liye ki aur kuch nahi mitana, use saare mare hue 5s aur 6s par peeche chalna padta hai jab tak 900 na mile. `10^5` jumps par ye lagbhag `n^2 / 4 = 2.5 · 10^9` steps hain. Bahut slow.

### Optimal

Ilaaj seedha hai: **sirf zinda entries** ek asli stack me rakho, aur mitaayi entries sach me hatao.

```python
board = []

def add_jump(h):
    removed = 0
    while board and board[-1] <= h:
        board.pop()
        removed += 1
    board.append(h)
    return removed
```

Main loop `removed` ko `total` me jodta hai aur `most = max(most, removed)` rakhta hai. Ant me hum `total`, `most` aur `len(board)` print karte hain.

Pehle sample par ise haath se chalate hain, pehle jump se:

```text
h     wipes (from the top)     removed   board after             total  most
420   -                        0         420                     0      0
380   -                        0         420 380                 0      0
400   380                      1         420 400                 1      1
400   400 (equal)              1         420 400                 2      1
350   -                        0         420 400 350             2      1
450   350, 400, 420            3         450                     5      3
```

Jawab `5 3 1` hai, jaisa chahiye. Aur `n - final size = 6 - 1 = 5`, yaani total.

Ab shuru wala sawaal: ek jump bahut entries pop kar sakta hai, to kya ye `O(n^2)` hai? Pops ko **poore run** par gino. Har jump theek ek baar push hota hai. Pop hui entry chali jaati hai aur phir kabhi push nahi hoti. To poore run me pops zyada se zyada pushes ki ginti, `n`, hain. Saare `while` loops milkar zyada se zyada `n` baar chalte hain, aur poora program `O(n)` hai. Mehenge jumps un entries ka bhugtaan karte hain jo saste jumps ne likhi thi, aur har entry ka bhugtaan sirf ek baar ho sakta hai. Ye bilkul lesson ki monotonic stack wali daleel hai: **pops gino, loop levels nahi**.

Doosra sample bhi chalate hain aur `if` wala version saath rakhte hain, kyunki yahan dono sabse zyada alag hain:

```text
h     while: removed  board after         if: removed  board after
510   0               510                 0            510
505   0               510 505             0            510 505
...   (each jump shorter, nothing wiped)
480   0               510 ... 480 (7)     0            510 ... 480 (7)
600   7               600                 1            510 505 500 495 490 485 600
```

`while` se jawab `7 7 1` hai. `if` se ye `1 1 7` hai: board me ab 600 485 ke neeche hai, jo har baad wale jump ke liye ghatta kram tod deta hai.

Yahan brute force aur stack ek jaise mitaate hain. Farak sirf itna hai ki brute force mitaayi entries paas rakhta hai aur unpar phir chalta hai. Unhe sach me hataana hi har entry ko ek baar "khatam" hone deta hai.

Ek galat mod dekhne laayak hai: "naye jump ko sirf sabse nayi entry ko harana hai, to ek check kaafi hai".

```python
if board and board[-1] <= h:
    board.pop()
    removed += 1
board.append(h)
```

Pehle sample par 450 sirf 350 mitata hai aur 420 aur 400 ke neeche likha jaata hai. Board ghatta nahi rehta, agle jumps galat entries se compare karte hain, aur jawab `5 3 1` ki jagah `3 1 3` aata hai. **Seekh: jab niyam "jab tak" kehta hai, to code `while` kehta hai. Jo step bahut items hata sakta hai use loop karna hi chahiye, aur amortized daleel batati hai ki loop koi problem nahi.**

> **Note:** Barabari ka jaal chupchaap hai. `<=` ki jagah `<` se pehla sample `5 4 1` deta hai: doosra 400 pehle wale ko nahi mitata, to board do 400s rakhta hai, aur baad me 450 3 ki jagah 4 entries mitata hai. Total sanyog se sahi hai, par maximum galat. Hamesha poochho ki **barabar** values par kya hota hai; statement ise apne shabdon me kehta hai ("lambi nahi"), aur tumhara comparison un shabdon se theek milna chahiye.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasaan hai. Likhne se pehle kuch sanity checks:

- Kya comparison `<=` hai, taaki barabar entry mite? Haan.
- Kya mitaana ek `while` loop hai jo pehle khaali board bhi check karta hai? Haan, khaali check top padhne se pehle aata hai.
- Kya `h` loop ke baad har baar likha jaata hai? Haan.
- Kya hum `removed` ka jod aur maximum dono rakhte hain? Haan.
- Java aur C me board `n` size ka array hai ek top index ke saath: us par kabhi `n` se zyada entries nahi hotin.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam poore run par pops ginne me tha. Code wahi hai jo ek beginner likhta; analysis hi batata hai ki wo kaafi achha hai.

## Jaancho aur seekho

Pehle sample par code ko chalte dekho: har frame ya to ek mitaana hai ya ek likhna. Gino: 5 mitaane aur 6 likhne, 6 jumps ke liye 11 steps.

[[visual:record-board-dry-run]]

### Time complexity kya hai?

Har jump ek baar push aur zyada se zyada ek baar pop hota hai, to saare `while` loops milkar zyada se zyada `n` pops karte hain, plus `n` pushes. Time complexity `O(n)` hai, jabki ek jump akele `O(n)` ka ho sakta hai. Flags wala brute force worst case me `O(n^2)` hai.

### Space complexity kya hai?

Worst case me board ke liye `O(n)` (sirf ghatte jumps).

### Bank ke coins se ek jaanch

Lesson ka bank method ek-ek jump karke wahi seema deta hai. Har jump 2 coins de: 1 apne likhne ke liye, aur 1 apni likhi entry par chhoda. Jab baad ka jump us entry ko mitata hai, wo entry ka coin use karta hai. To jump sirf apne likhne ka bhugtaan karta hai; uske saare mitaane pehle se chukaaye hue hain. Bank kabhi 0 se neeche nahi jaata, kyunki har entry theek wahi ek coin rakhti hai jo uske mitne ko chahiye, aur entry zyada se zyada ek baar mitti hai. To `n` jumps zyada se zyada `2n` coins ke hain.

### Dilchasp observations

- **Kul mitaayi = n - final size.** Pehla number tum ek bhi pop gine bina nikaal sakte ho. Ye tumhare code ke liye achha self-check hai.
- Ek jump poora board mita sakta hai (doosre sample jaisa), jabki total phir bhi zyada se zyada `n - 1` hai. Ek mehenga step run ko mehenga nahi banata.
- Final board "ab bhi khade records" ki list hai: us par har entry har baad wale jump se strictly lambi hai.
- Kyunki board strictly ghatta hai aur har height 1 se 900 ke beech hai, board par kabhi 900 se zyada entries nahi ho saktin. To is samasya me ek jump zyada se zyada 900 entries mitata hai; total ke liye amortized seema phir bhi behtar hai.
- Board ka kram hamesha strictly ghatta hai, to sabse nayi entry hamesha sabse chhoti hai. Isiliye mitaana jaari rakhna hai ya nahi, ye tay karne ke liye sirf top dekhna kaafi hai.

### Flag wala chalna slow kyun hai, gin kar

Brute force ko saw `900 5 6 5 6 ...` par `n` jumps ke saath gino. Chhote jumps ke `2j` ke baad history me 900 aur sabse nayi zinda entry ke beech lagbhag `2j` mari hui entries hain. Har `6` ko 900 tak pahunchne ke liye un sab ke paar chalna padta hai, to `j`-va `6` lagbhag `2j` steps ka hai. Saare `n / 2` sixes par jodne se lagbhag `2 · (1 + 2 + ... + n/2)` milta hai, jo lagbhag `n^2 / 4` hai. `n = 10^5` par ye `2.5 · 10^9` steps hain. Stack wala version, usi input par, har jump par theek ek push aur har `6` par zyada se zyada do pops karta hai: lagbhag `2n` steps. Wahi mitaana, wahi jawab, time me das hazaar se zyada ka farak. Badhte jumps is chalne ke liye aur bhi bure hain: har jump apne pehle wale ko mitata hai aur phir har purani mari entry paar karta hai, kul lagbhag `n^2 / 2` steps.

### Ye pattern kahan wapas aata hai

Record board is module ka **monotonic stack** hai, cost ki taraf se dekha hua. Next greater element, previous smaller element, skyline ke neeche sabse bada rectangle, price ka span: ye sab har index ek baar push aur zyada se zyada ek baar pop karte hain, aur sab isi wajah se `O(n)` hain. Sliding windows ka monotonic deque aage se bhi pops jodta hai, par ginti wahi hai: har index ek baar aata hai aur ek baar jaata hai. Jab bhi tum push karne wale `for` ke andar pop karne wala `while` likho, tum bina aur mehnat ke keh sakte ho "ek baar push, zyada se zyada ek baar pop, to `O(n)`".

### Aam galtiyan

- `<=` ki jagah `<`: barabar entries bachti hain, board strictly ghatta nahi rehta, aur teeno numbers badal sakte hain.
- `while` ki jagah `if`: har jump par zyada se zyada ek mitaana.
- Khaali stack ka top padhna: pehle check karo ki `board` khaali nahi hai.
- Mitaayi entries flags ke saath rakhna: sahi, par jin tests me mari entries jamaa hoti hain un par `O(n^2)`.
- Final size ke liye `n - total` print karna aur sanyog se sahi paana, jabki `total` galat nikaala: dono ko alag test karo.

### Apna code kaise test karo

Flags wala brute force likho, sirf 2 ya 3 alag heights wale random jumps banao (taaki barabari aksar ho), aur kuch hazaar chhoti lists par teeno numbers milao. Phir bade tests chalao: `10^5` badhte jumps, `10^5` ghatte jumps, aur saw `900 5 6 5 6 ...`; har ek second ke ek hisse me khatam hona chahiye.

### Hamare tests kaunse edge cases jaanchte hain

Ek jump, saare jumps barabar, sirf ghatte jumps (kuch nahi mitta), sirf badhte jumps (har ek ek mitata), ant me ek bahut lamba jump jo sab mita de, mitaane ke beech barabari, sabse chhoti aur sabse badi heights, sirf do alag heights wale `10^5` jumps, aur wo saw jo flag wale chalne ko quadratic banata hai.

### Interview follow-ups

- "Har jump ke liye wo sabse nayi entry print karo jise wo mita nahi saka." Ye loop ke baad, likhne se pehle, stack ka top hai: pichhla strictly lamba jump. Yahi classic "previous greater element" hai.
- "Agar barabar entries bachni chahiye to?" `<=` ko `<` karo; board strictly ghatne ki jagah non-increasing ban jaata hai, aur wahi `O(n)` daleel phir bhi chalti hai.
- "`O(n)` seema mujhe ek line me saabit karo." Har entry ek baar push aur zyada se zyada ek baar pop hoti hai, to poore run me pops zyada se zyada `n` hain.
- "Jumps cancel bhi ho sakte hain: aakhri jump undo karo." Tab mitaayi entries wapas aani chahiye, to yaad rakhna padega ki har jump ne kya mitaya. Total `O(n)` tabhi rehta hai jab har jump zyada se zyada ek baar undo ho; undo-redo ka loop ek mehenga jump baar-baar dohra sakta hai, aur amortized daleel toot jaati hai.

**Reflection: code ek loop ke andar loop hai, par andar wala loop aisi entries khaata hai jo kabhi wapas nahi aatin. Loop sizes ka guna karne ki jagah poore run par khatam hone wali cheez ginna, ek chhoti samasya me poora amortized analysis hai.**
