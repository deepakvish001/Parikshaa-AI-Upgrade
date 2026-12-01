## Samasya

**Parade line ek chain hai: `h` aage khada hai aur `next[i]` cadet `i` ke peeche khada hai (`0` = koi nahi). Ise aage se `1`, `2`, `3`, … cadets ke groups me kaato. Har poora group ulta karo; chhota aakhri group sirf tab ulta karo jab uski ginti even ho. Ye relink karke karo aur line print karo.**

```text
Input                 Output
2                     4 1 7 2 6 3 5
7 4                   2 3 5 4 1
3 5 6 7 0 2 1
5 2
4 5 1 0 3
```

Pehli line `4 7 1 3 6 2 5` hai. Iske groups `[4]`, `[7 1]`, `[3 6 2]` hain, aur phir ek group jisme 4 cadets hone chahiye par sirf `[5]` hai: ek cadet, odd ginti, to wo rehta hai. Nateeja `4 1 7 2 6 3 5` hai. Doosri line `2 5 3 1 4` hai, groups `[2]`, `[5 3]` aur 2 cadets ke chhote group `[1 4]` ke saath, even ginti, to wo bhi ghumta hai: `2 3 5 4 1`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Lesson me tumne "`k` ke groups me ulta karo" dekha hai, is niyam ke saath ki "chhota aakhri group rehta hai". Ye samasya jaan-boojh kar do cheezein badalti hai: group ka size badhta hai, aur chhote aakhri group ka apna niyam hai. Dono aisa twist hain jo interviewer ye dekhne ke liye jodta hai ki tum loop samajhte ho ya sirf yaad rakhte ho.

Chalo statement ko uske **key hisson** me todte hain:

- Line `h` se **links ki ek chain** hai. Cadet numbers sirf naam hain.
- Groups **aage se** kaate jaate hain, sizes `1, 2, 3, …` ke saath: group `s` me `s` cadets hain.
- Har **poora** group ulta hota hai. Size 1 ka group bhi ulta hota hai, jo kuch nahi badalta.
- **Aakhri** group **chhota** ho sakta hai. Wo sirf tab ulta hota hai jab uski ginti **even** ho.
- Groups apni jagah rakhte hain. Sirf har ghume group ke andar ka kram badalta hai.
- Hume **relink** karna hai. Kya head badalta hai? Chalo jaanchte hain.

Ye aakhri baat dhyaan maangti hai. Pehla group akela `[h]` hai, aur wo kabhi nahi badalta. To is samasya me head **kabhi nahi** badalta! Pehla cadet pehla hi rehta hai. Ye ek accha sanyog hai, aur phir bhi dummy use karne ki acchi wajah hai: code har group ke liye wahi hai, aur hume us sanyog par nirbhar nahi rehna padta.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int turnGroups(vector<int>& nxt, int n, int head) {
    // dummy in front; before = dummy; size = 1
    // while cadets remain after before:
    //     count up to size cadets
    //     if the group is short and odd: stop
    //     reverse that many, stitch both ends
    //     before = the group's new last cadet; size = size + 1
    // return nxt[dummy]
}
```

Andar kya jaata hai: links, size, aur pehla cadet. Bahar kya aata hai: drill ke baad pehla cadet. Links `nxt` ke andar badalte hain, aur khaali slot `nxt[n + 1]` dummy rakhta hai.

### Input ke baare me sawaal

- Kya ek cadet ho sakta hai? **Haan.** 1 ka ek group; kuch nahi badalta.
- Kya har group poora ho sakta hai? **Haan**, jab `n` `1`, `3`, `6`, `10`, `15`, … ho, ek triangular number.
- Aakhri group kitna chhota ho sakta hai? **1 cadet se lekar apne size se ek kam tak.**
- Kya line `1, 2, 3, …` hai? **Hamesha nahi.** Links follow karo.
- Kitna bada? **Kul `10^5` cadets tak, `10^4` lines tak me.**

### Output ke baare me sawaal

- Har line me kitne numbers? **Theek `n`.**
- Kya do outputs sahi ho sakte hain? **Nahi.**
- Kya pehla cadet kabhi badalta hai? **Nahi**, jaisa abhi dekha. Output ke liye ek accha sanity check.

> **Note:** 1 ka chhota group ulta ho ya na ho, ek jaisa dikhta hai. To jis test ka chhota group 1 cadet ka hai wo "hamesha ulta" ko sahi niyam se alag nahi kar sakta. Use pakadne ke liye 3, 5, … ke chhote groups wale tests chahiye, aur "kabhi ulta nahi" pakadne ke liye 2, 4, … ke chhote groups.

### Kya store karein

Input ek **array pool** hai: cadet `i` node `i` hai, `nxt[i]` uska arrow hai, `0` `null` hai, aur slot `n + 1` dummy hai. Har group ke liye hum use karte hain:

- `before`: group se theek pehle wala cadet (shuru me dummy);
- `size`: wo size jo is group ka hona chahiye;
- `cnt`: isme sach me kitne cadets hain (`cnt ≤ size`);
- `first`: group ka pehla cadet, jo ghumne ke baad aakhri ban jaata hai;
- `prev`, `cur`, `after`: reversal loop.

### Groups kaise girte hain

Chhote `n` ke liye ye dekhna madad karta hai ki groups kahan khatam hote hain. 1 ghatao, phir 2, phir 3, aur aage, jab tak line me utne cadets bache hon; jo bachta hai wo chhota group hai.

```text
n    full groups     short group   short group turns?
1    1               -             -
2    1               1             no (odd)
3    1 2             -             -
4    1 2             1             no (odd)
5    1 2             2             yes (even)
6    1 2 3           -             -
7    1 2 3           1             no (odd)
8    1 2 3           2             yes (even)
9    1 2 3           3             no (odd)
10   1 2 3 4         -             -
```

Poori lambaiyan `1, 3, 6, 10, 15, …` triangular numbers hain. Inme se kisi do ke beech, chhota group 1 se lekar agle group se ek kam tak har size leta hai, to teeno cases (koi chhota group nahi, chhota odd, chhota even) baar-baar aate hain. Hamare tests teeno me se lambaiyan chunte hain.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
line 1 2 3 4 5 6 7 8 9 10        ->  1 3 2 6 5 4 10 9 8 7
```

**Kyun ye example?** Har group poora hai: sizes 1, 2, 3, 4 ka jod 10 hai. Ye drill ka saada roop hai, bilkul bina chhote group ke, aur ye jawab ka aakar dikhata hai: har block apni jagah ulta.

```text
line 9 8 7 6 5 4 3 2 1           ->  9 7 8 4 5 6 3 2 1
```

**Kyun ye example?** Nau cadets: 1, 2, 3 ke groups, aur jahan 4 hone the wahan 3 ka chhota group. Teen odd hai, to `3 2 1` rehta hai. Jo code hamesha aakhri group ulta karta hai wo yahan `… 1 2 3` print karta hai.

```text
line 2 5 3 1 4                   ->  2 3 5 4 1
```

**Kyun ye example?** Paanch cadets: 1 aur 2 ke groups, phir jahan 3 hone the wahan 2 ka chhota group. Do even hai, to `1 4` `4 1` ban jaata hai. Lesson ke niyam "chhota aakhri group rehta hai" wala code yahan `… 1 4` print karta hai.

Kuch observations:

- Group chhota hai ya nahi, ye use **gine** bina nahi jaan sakte. To har group hai: gino, tay karo, ghumao.
- Ginne wali walk aur ghumane wali walk wahi cadets dekhti hain, to har cadet constant baar dekha jaata hai.
- Groups ki ginti chhoti hai: sizes `1 + 2 + … + g ≈ g^2 / 2`, to `g ≈ √(2n)`, `10^5` cadets ke liye lagbhag 447.
- Group ghumne ke baad uska **purana pehla** cadet uska **naya aakhri** cadet hai. Wahin agla group judta hai.

### Brute force

**Idea 1: har group ke liye dobara banao.** Har group ke liye poori line ki list banao, niyam kahe to group ka slice ulta karo, aur saare `n` links wapas likho.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
cnt = min(size, n - start)
if cnt == size or cnt % 2 == 0:
    order[start:start + cnt] = order[start:start + cnt][::-1]
for a, b in zip(order, order[1:]):
    nxt[a] = b
nxt[order[-1]] = 0
```

Ye sahi hai. Par ye har group par do poore pass karta hai. `10^5` cadets par lagbhag 447 groups ke saath ye lagbhag `9 · 10^7` steps hai. C++ me ye pass ho jaata; Python me ye kai second leta hai, aur hamare sabse bade tests **TLE** paate hain. Ye wo ek cheez bhi barbaad karta hai jisme chain acchi hai: baaki ko chhue bina kuch arrows badalna.

**Idea 2: har group tak head se chalo.** Chain rakho, par har group ke liye head se group ki shuruaat tak, position se, chalo. Group `s` position `1 + 2 + … + (s − 1)` se shuru hota hai, to walks milkar lagbhag `g^3 / 6` hoti hain: `10^5` cadets ke liye lagbhag `1.5 · 10^7` steps. Ye fail hone layak dheema nahi, par ye barbaad kaam hai: pichla group theek wahin khatam hua tha jahan ye shuru hota hai.

**Idea 3: list copy, kaati aur ulti.** Line par ek baar chal kar list banao, list ko slices se groups me kaato, sahi wale ulte karo, aur print karo. Ye `O(n)` hai aur hamara **checker** hai. Par ye koi link nahi badalta.

Ab complexity ki jaanch. Kya hum behtar kar sakte hain?

- Kram jaanne ke liye har cadet dekhna padega: `O(n)` sabse kam hai.
- Ghume group ke har cadet ka arrow ek baar badalna padega: kul me ye bhi `O(n)`.
- Agar hum kabhi head par wapas na jaayein, aur har group wahin se shuru ho jahan pichla khatam hua, to poori drill ek pass plus ginti hai.

### Optimal

Groups par ek ke baad ek chalo, `before` rakhte hue, jo abhi ke group se theek pehle wala cadet hai.

**Step 0.** `dummy = n + 1`, `nxt[dummy] = head`, `before = dummy`, `size = 1`.

**Step 1: gino.** `p = nxt[before]` aur `cnt = 0` se shuru karo. Jab tak `p ≠ 0` aur `cnt < size`: `cnt += 1`, `p = nxt[p]`. Ab `cnt` group ka asli size hai, aur `p` uske baad ka pehla cadet hai.

**Step 2: tay karo.** Agar `cnt < size` aur `cnt` odd hai, to ye chhota group hai jo apna kram rakhta hai. Ruko. (Chhota group hamesha aakhri hota hai, kyunki line khatam ho chuki hai.)

**Step 3: ghumao.** `first = nxt[before]`, `prev = 0`, `cur = first`, aur jaani-pehchaani chaar lines ke `cnt` rounds.

**Step 4: silo.** `nxt[before] = prev` (group ka naya pehla cadet) aur `nxt[first] = cur` (group ke baad wala cadet, ya `0`).

**Step 5: aage badho.** `before = first`, kyunki `first` ab group ka aakhri cadet hai. Phir `size += 1`, aur jab tak `nxt[before] ≠ 0` step 1 par wapas.

Loop khatam hone par `nxt[dummy]` lautao.

```python
def turn_groups(nxt, n, head):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    size = 1
    while nxt[before] != 0:
        cnt = 0
        p = nxt[before]
        while p != 0 and cnt < size:
            cnt += 1
            p = nxt[p]
        if cnt < size and cnt % 2 == 1:
            break
        first = nxt[before]
        prev = 0
        cur = first
        for _ in range(cnt):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[before] = prev
        nxt[first] = cur
        before = first
        size += 1
    return nxt[dummy]
```

Dekho ki chhote **even** group ke baad loop khud bhi khatam hota hai: wo group ghumta hai, `before` uske aakhri cadet par jaata hai, jiska arrow `0` hai, aur `while` ki shart fail hoti hai. Sirf chhote **odd** group ko saaf `break` chahiye.

Chalo sample 1 ki pehli line haath se chalate hain. `next[1..7] = 3 5 6 7 0 2 1`, `head = 4`, to line `4 7 1 3 6 2 5` hai. Dummy `8` hai, `nxt[8] = 4`.

```text
size  before  counted      cnt  rule        turn              stitches             new before
1     8       4            1    full        4                 nxt[8]=4, nxt[4]=7   4
2     4       7 1          2    full        7 1 -> 1 7        nxt[4]=1, nxt[7]=3   7
3     7       3 6 2        3    full        3 6 2 -> 2 6 3    nxt[7]=2, nxt[3]=5   3
4     3       5            1    short, odd  stop              -                    -
```

Hum `nxt[8] = 4` lautate hain. Walk `4 → 1 → 7 → 2 → 6 → 3 → 5` hai, aur hum `4 1 7 2 6 3 5` print karte hain. Ye mel khaata hai.

Size 2 wali row dhyaan se dekho. Ghumne se pehle chain `4 → 7 → 1 → 3` hai. Loop do rounds chalta hai: `nxt[7] = 0`, phir `nxt[1] = 7`, aur `prev = 1` aur `cur = 3` chhodta hai. Stitches `nxt[4] = 1` aur `nxt[7] = 3` likhte hain. Ab chain `4 → 1 → 7 → 3` padhti hai, aur cadet 7, jo group ka pehla tha, ab uska aakhri hai aur aage 3 me jaata hai. Isiliye agla `before` 7 hai.

Doosri line: `next[1..5] = 4 5 1 0 3`, `head = 2`, line `2 5 3 1 4`, dummy `6`.

```text
size  before  counted      cnt  rule         turn             stitches             new before
1     6       2            1    full         2                nxt[6]=2, nxt[2]=5   2
2     2       5 3          2    full         5 3 -> 3 5       nxt[2]=3, nxt[5]=1   5
3     5       1 4          2    short, even  1 4 -> 4 1       nxt[5]=4, nxt[1]=0   1
```

Size 3 ke baad `before = 1` aur `nxt[1] = 0`, to loop khatam. Hum 2 lautate hain, aur walk `2 → 3 → 5 → 4 → 1` `2 3 5 4 1` print karti hai.

Ab sample 2 ki teesri line, `9 8 7 6 5 4 3 2 1`, jo 1 se bade chhote odd group par khatam hoti hai. 1, 2 aur 3 ke groups ghumte hain: `9`, phir `8 7` `7 8` banta hai, phir `6 5 4` `4 5 6` banta hai. `before` cadet 6 par (size-3 group ka purana pehla, ab uska aakhri), size 4 ki ginti `3`, `2`, `1` chalti hai aur `0` se milti hai: `cnt = 3`. Teen chaar se kam aur odd hai, to loop rukta hai aur `3 2 1` apna kram rakhta hai. Jawab `9 7 8 4 5 6 3 2 1` hai. Yahi line "hamesha ulta" ko pakadti hai, kyunki 3 ka chhota group ulta hone par alag dikhta hai.

> **Note:** Ab tak ki har line me pehla cadet pehla hi raha, jaisa humne socha tha. Dummy phir bhi apni jagah kamaata hai: ye size 1 ke group ko baaki har group jaisa ek `before` deta hai, to koi special pehla round nahi.

**Doosra tareeka: ek baar gino.** Tum poori line par ek baar chal kar `n` bhi nikaal sakte ho, aur phir koi arrow chhoone se pehle `n` se group sizes nikaal sakte ho: 1, 2, 3, … ghatao jab tak baaki agle size jitna ho; jo bachta hai wo chhota group hai, aur uski parity batati hai ki wo ghumta hai ya nahi. `n = 14` ke liye: `14 − 1 − 2 − 3 − 4 = 4`, jo 5 se kam hai, to chhote group me 4 cadets hain aur wo ghumta hai. Tab drill ko har group ki ginti nahi chahiye, sirf reversal aur stitches. Dono tareeke har cadet ko constant baar dekhte hain, to dono `O(n)` hain. Hum har group par ginte hain kyunki isme extra pass nahi chahiye aur ye tab bhi chalta hai jab lambai di na gayi ho.

Ye hamesha sahi kyun hai? Bahari loop ke har round se pehle ye vaakya sach hai: **dummy se `before` tak ab tak ka har group niyam se sambhala ja chuka hai, aur `nxt[before]` se line ka baaki hissa bina chhua hai, purane kram me; `size` wo size hai jo agle group ka hona chahiye.** Shuru me kuch nahi sambhala gaya aur `size = 1`. Ek round agla group ginta hai, aur ya to rukta hai (chhota odd group, jo waisa hi rehta hai, to vaakya aakhri line batata hai) ya us group ko apni jagah ghumata hai, use `before` aur baaki ke beech silta hai, aur `before` ko group ke aakhri cadet par le jaata hai, `size` ek bada karke. Jab `before` ke baad kuch nahi bachta, poori line sambhal li gayi.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: aakhri group hamesha ulta karna.** Ek learner jitne bhi `cnt` cadets hain unhe ulta kar deta hai, bina even check ke. Even size ke chhote groups sahi aate hain, aur 1 ke chhote groups bhi. Par `9 8 7 6 5 4 3 2 1` par chhota group `3 2 1` `1 2 3` ban jaata hai. **Seekh: jab niyam me shart ho, to aisa test likho jahan shart jhoothi ho aur fark dikhe. 1 ka chhota group is bug ko chhupa deta hai.**

**Galat mod 2: chhota group kabhi ulta na karna.** Learner lesson ka k-group niyam yaad rakhta hai, "chhota aakhri group rehta hai", aur kisi bhi chhote group par ruk jaata hai. `2 5 3 1 4` par group `1 4` ko ghumna chahiye aur nahi ghumta. **Seekh: is samasya ka niyam padho, wo nahi jo tumhe yaad hai. Wahi loop kai niyamon ki seva karta hai.**

**Galat mod 3: `before = prev`.** Group ghumane ke baad learner `before` ko `prev` par le jaata hai. Par `prev` group ka **naya pehla** cadet hai. Agla group tab abhi ghume group ke beech se gina jaata hai, aur galat jagah sila jaata hai. Pehli sample line par ye `4 1 6 5 2 7 3` print karta hai. **Seekh: reversal ke baad purana pehla node naya aakhri node hai. Agla hissa hamesha aakhri node par judta hai.**

Chalo galat mod 3 ko pehli sample line par bigadte dekhte hain. Groups 1 aur 2 pehle theek hain: group 2 ke baad chain `4 → 1 → 7 → 3 → …` hai. Par `before` `first = 7` ki jagah `prev = 1` par jaata hai. Size 3 ki ginti tab `nxt[1] = 7` se shuru hoti hai aur `7 3 6` leti hai, ek "group" jo group 2 ke ant ko group 3 ki shuruaat se milata hai. Use ghuma kar cadet 1 ke baad silna dono groups tod deta hai, aur galtiyan wahan se badhti hain. Output `4 1 6 5 2 7 3` me har cadet ek baar hai, to ye sahi jaisa dikhta hai, isiliye aise bugs halki testing me bach jaate hain.

**Galat mod 4: har group par dobara banana.** Idea 1. Sahi aur saral, aur `10^5` cadets par Python me **TLE**. **Seekh: har group ka kaam group par nirbhar hona chahiye, poori line par nahi.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya `nxt[dummy]` `head` ki taraf point karta hai, `before = dummy` aur `size = 1` ke saath? Haan.
- Kya ginti `size` cadets par ya line ke ant par rukti hai, jo pehle aaye? Haan.
- Kya rukne ki shart theek "chhota aur odd" hai? Haan: `cnt < size` aur `cnt % 2 == 1`.
- Kya reversal `cnt` rounds chalta hai, `size` nahi? Haan: chhote even group me `size` se kam hain.
- Kya dono stitches hain? Haan.
- Kya `before` `first` par jaata hai? Haan.
- Kya `size` har group par ek badhta hai? Haan.
- Kya array dummy ke liye `n + 2` lamba hai? Haan.

[[code-tabs]]

Function ek ginti loop, ek reversal loop, aur do stitches hai, dohraaya hua. Dhyaan niyam me aur is me gaya ki `before` kahan jaata hai.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har frame ek ghumaya aur sila hua group hai; pehli line ke ant ka frame wo chhota odd group dikhata hai jo apna kram rakhta hai.

[[visual:groups-dry-run]]

### Time complexity kya hai?

Ginti wali walk har cadet ko ek baar dekhti hai, plus har group par ek extra step ye dekhne ke liye ki group kahan khatam hota hai. Reversal har cadet ka arrow zyada se zyada ek baar ghumata hai. Stitches har group par `O(1)` hain, aur lagbhag `√(2n)` groups hain. To Time complexity har line ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `10^5`. Idea 1 `O(n · √n)` tha, ek lambi line par lagbhag `9 · 10^7` steps.

### Space complexity kya hai?

Naamon ki ek tay ginti aur ek khaali slot: `O(1)` extra space. Idea 1 aur checker ko `n` cadets ki list chahiye thi.

### Dilchasp observations

- Head kabhi nahi badalta, kyunki pehle group me ek cadet hai. Dummy phir bhi kaam ka hai: ye pehle group ka special case hata deta hai, aur agar pehle group ka size badle to bhi wahi code chalta hai.
- Chhota group sirf `n` se tay hota hai. Agar tum pehle poori line gino, to pehle se jaante ho ki aakhri group kitna bada hai aur wo ghumta hai ya nahi, aur har group ki ginti chhod sakte ho. Dono tareeke `O(n)` hain; har group par ginne me extra pass nahi chahiye aur ye tab bhi chalta hai jab tum `n` nahi jaante.
- Har group ke liye tay size `k` aur niyam "chhota rehta hai" ke saath ye classic k-group reversal hai. Sirf do lines alag hain: `size += 1` aur rukne ki shart.
- Reversal loop ke baad `cur` wahi cadet hai jo ginti loop ka `p`: dono group ke baad ka pehla cadet hain. Ginti wali walk ne pehle hi wo jagah dhoondh li jahan doosre stitch ko point karna hai. Tum seedha `p` se sil sakte ho; hum `cur` use karte hain taaki reversal block bilkul lesson wale jaisa padha jaaye.
- Size 1 ka group ghumana kuch nahi karta par phir bhi ek round aur do stitches chalata hai. Ye nuksaan nahi karta aur loop ko ek jaisa rakhta hai.
- Groups badhte hain, to `10^5` cadets ke liye unme se sirf lagbhag 447 hain. Har group par koi bhi `O(n)` kaam C++ me chal jaata hai par Python me nahi, jo theek hamare timing tests dikhate hain.

### Aam galtiyan

- Is samasya ke niyam ki jagah lesson ka niyam (chhota group rehta hai) lagana.
- Har chhota group ulta karna, odd ho ya even.
- Chhote group me `size` cadets ulte karna, line ke ant se aage chal jaana.
- `before` ko `first` ki jagah `prev` par le jaana.
- `size` ko 0 ya 2 se shuru karna, jo har group khiska deta hai.
- `nxt[first] = cur` bhoolna, jo pehle group ke baad line kaat deta hai.
- `cnt < size` seema ke bina ginna, jisse ginti har baar line ke ant tak chalti hai: sahi jawab, par phir se har group par `O(n)`.
- Chhote group ke liye `cnt % 2` ki jagah `size % 2` jaanchna: niyam un cadets ke baare me hai jo wahan hain, un ke baare me nahi jo hone chahiye.
- Har group ke liye line dobara banana ya dobara chalna.

### Brute force ke saath testing

List-aur-slices wala brute force stress test ka swabhavik saathi hai. Har tarah ki lambaiyan banao: triangular lambaiyan (saare groups poore), aisi lambaiyan jo chhota odd group chhodein, aur aisi jo chhota even group chhodein. Pakka karo ki chhote odd groups me 3 aur usse bade size hon, kyunki 1 ka chhota group "hamesha ulta" bug nahi dikha sakta. Cadet numbers shuffle karo taaki jo program kram numbering se padhta hai wo fail ho.

### Timing tests kaise bane

Idea 1 har group par lagbhag `2n` steps karta hai. Ise dikhane ke liye timing tests lagbhag `10^5` cadets ki akeli lines use karte hain, jitna input allow karta hai, to lagbhag 447 groups aur lagbhag `9 · 10^7` steps hain. Hum unhe har tarah ka ant dete hain: saare groups poore, chhota odd group aur chhota even group, to wahi tests poore size par niyam bhi jaanchte hain. Sahi `O(n)` hal unhe har language me, Python samet, ek second se kaafi kam me khatam karta hai.

### Hamare tests kaunse edge cases jaanchte hain

Ek, do aur teen cadets, chhe aur das cadets (saare groups poore), chaar cadets (1 ka chhota group), paanch aur aath cadets (2 ke chhote groups), nau cadets (3 ka chhota group), chaudah cadets (4 ka chhota group), pandrah cadets (paanch poore groups), ek input me 1 se 7 cadets ki lines, gyarah ki ulti line, `10^4` chhoti lines, aur lagbhag `10^5` cadets ki akeli lines poore, chhote odd aur chhote even ant ke saath.

### Interview follow-ups

- "Sirf even positions wale groups ulte karo." Groups ka counter rakho; even counts par ghumao, aur baaki ke liye sirf `before` ko `cnt` aage badhao.
- "Agar chhota group sirf tab ghume jab wo apne size ka kam se kam aadha ho to?" Sirf rukne ki shart badlo `cnt < size and 2 * cnt < size` me. Is tarah ka har niyam usi ek line me rehta hai.
- "Group sizes kisi di gayi list ke hisaab se rakho." `size += 1` ko list ke agle size se badlo; baaki waisa hi.
- "Ye bhi print karo ki kitne groups ghume." Loop me counter jodo; ye poore groups ki ginti hai, plus ek agar chhota group even hai. Upar ki table se tum ise sirf `n` se bhi nikaal sakte ho.
- "Recursion se karo." Ek group sambhalo aur baaki par recurse karo. Depth groups ki ginti hai, lagbhag `√(2n)`, jo chhoti hai, to yahan recursion surakshit hai, `10^5` nodes ke poore recursive reversal ke ulat.

**Reflection: group reversal hamesha wahi teen chaalein hain, gino, ghumao, silo, to chhote group ka niyam statement se lo, aur yaad rakho ki ghumne ke baad purana pehla node naya aakhri hai, jahan agla group judta hai.**
