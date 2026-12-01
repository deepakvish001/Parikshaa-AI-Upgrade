## Samasya

**Students ki line ek chain hai: `h` sabse aage chalta hai aur `next[i]` student `i` ke peeche chalta hai (`0` = koi nahi). Positions `l` se `r` tak ke students relink karke ulte karo, baaki sabko apni jagah rakho, aur aage se placards print karo.**

```text
Input                 Output
2                     5 31 40 26 12 7
6 4 2 5               9 8 4
12 40 7 5 31 26
6 5 0 1 3 2
3 2 1 3
9 4 8
0 3 1
```

Students ki pehli line `4 → 1 → 6 → 2 → 5 → 3` hai, aur unke placards `5 12 26 40 31 7` padhte hain. Positions 2 se 5 students `1 6 2 5` hain. Ulte hokar wo `5 2 6 1` hain, to placards `5 31 40 26 12 7` padhte hain. Doosri line `2 → 3 → 1` hai placards `4 8 9` ke saath, aur `l = 1`, `r = 3` poori line ulti kar deta hai: `9 8 4`.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me poochho: "Kya `l` aur `r` positions hain ya node numbers?" aur "Kya `l` 1 ho sakta hai?" Yahan wo positions hain, aur haan, `l` 1 ho sakta hai. Yahi doosra jawab wajah hai ki is samasya ko dummy node chahiye.

Chalo statement ko uske **key hisson** me todte hain:

- Line `h` se **links ki ek chain** hai. Student numbers sirf naam hain.
- `l` aur `r` **positions** hain, aage se gini hui, `1` se shuru.
- Sirf **`l` se `r` tak ka hissa** ulta hota hai. Uske pehle ka hissa aur uske baad ka hissa nahi hilte.
- Hume **relink** karna hai, values ko nayi list me copy nahi.
- Jab `l = 1`, **pehla student badalta hai**. Jab `r = n`, hisse ke **baad kuch nahi** hai.
- Ek input me **kai lines** hain.

Koi logic likhne se pehle, chalo function ka dhaancha likh lete hain jise hum bharenge:

```cpp
int reverseBetween(vector<int>& nxt, int n, int head, int l, int r) {
    // find the student just before position l
    // turn the arrows of positions l..r around
    // stitch both ends of the stretch back into the line
    // return the student who now walks first
}
```

Andar kya jaata hai: links, size, pehla student, aur do positions. Bahar kya aata hai: naya pehla student. Links `nxt` ke andar badalte hain. Khaali slot `nxt[n + 1]` hamare use ke liye hai.

### Input ke baare me sawaal

- Kya `l` `r` ke barabar ho sakta hai? **Haan.** Ek student ka hissa nahi badalta.
- Kya `l` `1` ho sakta hai? **Haan.** Tab head badalta hai.
- Kya `r` `n` ho sakta hai? **Haan.** Tab hisse ke baad koi student nahi.
- Kya poori line ulti ho sakti hai (`l = 1`, `r = n`)? **Haan.**
- Kya line `1, 2, 3, …` hai? **Hamesha nahi.** Links follow karo.
- Kitna bada? **Saari lines me zyada se zyada `5 · 10^4` students, `10^4` lines tak.**

### Output ke baare me sawaal

- Har line me kitne numbers? **Theek `n`.** Koi line nahi chhodta.
- Placards ya student numbers? **Placards**, `v[i]`.
- Kya do outputs sahi ho sakte hain? **Nahi.** Nayi line tay hai.

> **Note:** Un jawabon me se teen, teen alag jaal hain: `l = 1` (head badalta hai), `r = n` (peeche jodne ko kuch nahi), aur `l = r` (kuch nahi badalta). Accha hal teeno ko code ki unhi lines se aur bina kisi `if` ke sambhalta hai.

### Kya store karein

Input ek **array pool** hai: student `i` node `i` hai, `nxt[i]` uska arrow hai, `v[i]` uska data hai, aur `0` `null` hai. Hum chaar naam use karenge, wahi chaar jo lesson me the:

- `before`: position `l` se theek pehle wala student. Iska arrow hisse ki nayi shuruaat ki taraf point karna chahiye.
- `first`: position `l` wala student. Ghumne ke baad ye hisse ka **aakhri** student hai.
- `prev` aur `cur`: reversal ki jaani-pehchaani jodi. `r − l + 1` rounds ke baad `prev` hisse ki nayi shuruaat hai aur `cur` uske baad ka pehla student.

Aur ek madadgaar: ek **dummy** node, jise hum khaali slot `n + 1` me rakhte hain. Ye head ki taraf point karta hai, taaki position `l` se pehle hamesha ek node ho, tab bhi jab `l = 1`.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
line 1 -> 2 -> 3 -> 4 -> 5, placards 10 20 30 40 50, l = 3, r = 3   ->  10 20 30 40 50
```

**Kyun ye example?** Ek student ka hissa. Kuch nahi badalta. Ye jaanchta hai ki hamare stitches student ko theek wahin wapas rakhte hain jahan wo tha.

```text
line 3 -> 1 -> 4 -> 2, placards 7 6 3 2, l = 1, r = 2   ->  6 7 3 2
```

**Kyun ye example?** Yahan `l = 1`, to hisse se pehle koi nahi, aur head student 3 se student 1 ban jaata hai. Bina dummy ke code ko yahan special case chahiye, aur aksar yahin wo tootta hai.

```text
line 4 -> 1 -> 6 -> 2 -> 5 -> 3, placards 5 12 26 40 31 7, l = 2, r = 5   ->  5 31 40 26 12 7
```

**Kyun ye example?** Isme hisse se pehle ek student (student 4) aur uske baad ek student (student 3) hai, to dono stitches maayne rakhte hain. Haath se chalane ke liye hum yahi lenge.

Kuch observations:

- Position `l` se pehle ka hissa nahi chhua jaata, sivaay **ek arrow** ke: `before` ka arrow, jise ab position `r` wale student ki taraf point karna hai.
- Position `r` ke baad ka hissa poori tarah nahi chhua jaata. Sirf usme **aane wala** arrow badalta hai: ab wo position `l` wale student se aata hai.
- Hisse ke andar har arrow ghumta hai, bilkul poore reversal ki tarah.
- To kaam hai: `before` tak chalo, reversal loop `r − l + 1` baar chalao, phir do arrows theek karo. In do arrow fixes ko hum **stitches** kehte hain.

### Brute force

Sabse saral idea: placards ko line ke kram me ek list me copy karo, slice ulta karo, aur print karo.

```python
order = []
cur = head
while cur != 0:
    order.append(v[cur])
    cur = nxt[cur]
order[l - 1:r] = order[l - 1:r][::-1]
```

Ye sahi aur `O(n)` hai. Ye hamara **checker** hai. Par ye koi link nahi badalta. Memory me chain abhi bhi purani line hai. Agar kaam line badalna hai, to ye wo nahi karta.

Ek dheema tareeka hai jo relink karta hai: `l + 1` se `r` tak har position `p` ke liye, head se position `p` tak chalo, us student ko alag karo, aur use `before` ke theek baad daal do. Har walk `n` steps tak ho sakti hai, to poora kaam `O(n · (r − l))` hai, yani `O(n^2)`, `5 · 10^4` students ki ek line ke liye lagbhag `10^9` steps. Hume ek pass chahiye.

Ab complexity ki jaanch. Kya hum behtar kar sakte hain?

- Singly linked chain me position `l` tak pahunchne ke liye `l − 1` steps chalne padte hain. Isse bachne ka koi raasta nahi.
- Hisse ke andar har arrow ghumna chahiye, to `r − l + 1` ghumaav zaroori hain.
- Do stitches `O(1)` hain.

To `O(r)` kaam sabse kam hai jo hum kar sakte hain, aur head se ek pass theek yahi deta hai.

### Optimal

**Step 1: dummy.** Hum `nxt[dummy] = head` set karte hain, jahan `dummy = n + 1`. Ab line `dummy → h → …` hai, aur position `p` dummy se theek `p` steps door hai. To position `l` se pehle wala student dummy se `l − 1` steps door hai. Jab `l = 1`, wo 0 steps hai: `before` khud dummy hai. Koi special case nahi.

Sirf ek `if (l == 1)` kyun nahi? Tum likh sakte ho, aur wo chalta hai. Par tab code ke do raaste hain: ek jahan naya head `prev` hai aur pehla stitch chhoot jaata hai, aur ek jahan `head` rehta hai aur pehla stitch hota hai. Do raaste matlab bug ke liye dugni jagah, aur `l = 1` wala raasta wahi hai jo chhote haath ke tests aksar chhod dete hain. Dummy dono raaston ko ek bana deta hai. Keemat ek khaali slot hai, jo statement hume muft me deta hai.

**Step 2: chalo.** `before = dummy`, phir `l − 1` baar `before = nxt[before]`. Phir `first = nxt[before]`.

**Step 3: hissa ulta karo.** `prev = 0` aur `cur = first` se shuru karo, aur chaar lines `r − l + 1` baar chalao:

```text
after = nxt[cur];  nxt[cur] = prev;  prev = cur;  cur = after;
```

Loop ke baad `prev` wo student hai jo position `r` par tha (hisse ki nayi shuruaat), aur `cur` wo student hai jo position `r + 1` par tha, ya `0` agar `r = n`.

**Step 4: stitch.** Do arrows:

- `nxt[before] = prev`: aage wala hissa ab hisse ki nayi shuruaat me jaata hai.
- `nxt[first] = cur`: hisse ki purani shuruaat, ab uska ant, peeche wale hisse me jaati hai.

**Step 5: `nxt[dummy]` lautao.** Agar `l = 1`, to pehle stitch ne `nxt[dummy]` ko naya pehla student bana diya. Warna wo abhi bhi `head` hai. Dono tarah, `nxt[dummy]` sahi hai.

```python
def reverse_between(nxt, n, head, l, r):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    for _ in range(l - 1):
        before = nxt[before]
    first = nxt[before]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[before] = prev
    nxt[first] = cur
    return nxt[dummy]
```

Chalo sample 1 ki pehli line haath se chalate hain. `next[1..6] = 6 5 0 1 3 2`, `head = 4`, `l = 2`, `r = 5`, to line `4 1 6 2 5 3` hai. Dummy `7` hai, aur `nxt[7] = 4`.

Walk `l − 1 = 1` step leti hai: `before = nxt[7] = 4`. Phir `first = nxt[4] = 1`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      1    6                 nxt[1] = 0       1     6
2      6    2                 nxt[6] = 1       6     2
3      2    5                 nxt[2] = 6       2     5
4      5    3                 nxt[5] = 2       5     3
```

Ab stitches: `nxt[4] = 5` (before → nayi shuruaat) aur `nxt[1] = 3` (purani shuruaat → baaki). Hum `nxt[7] = 4` lautate hain. Walk `4 → 5 → 2 → 6 → 1 → 3` hai, aur placards `5 31 40 26 12 7` hain. Ye mel khaata hai.

Doosri line: `2 → 3 → 1`, `l = 1`, `r = 3`. Dummy `4` hai, `nxt[4] = 2`. Walk 0 steps leti hai, to `before = 4`, yani dummy, aur `first = 2`.

```text
round  cur  after  turn            prev  cur
1      2    3      nxt[2] = 0      2     3
2      3    1      nxt[3] = 2      3     1
3      1    0      nxt[1] = 3      1     0
```

Stitches: `nxt[4] = 1` aur `nxt[2] = 0`. Hum `nxt[4] = 1` lautate hain, naya head. Walk `1 → 3 → 2` hai, aur placards `9 8 4` hain. Dummy ne "hisse se pehle wale student" ki jagah li, aur head ka badlaav usi ke zariye hua, bina kisi special case ke.

Aur `l = r` wala case, sample 2 ki pehli line `l = r = 3` ke saath: `before` position 2 wala student hai, ek round `first` ka arrow `0` ki taraf ghumata hai, phir `nxt[before] = first` aur `nxt[first] = cur` theek wahi arrows wapas rakhte hain jo pehle the. Kuch nahi badalta, jaisa hona chahiye.

> **Note:** Doosra stitch `first` use karta hai, jise humne loop se **pehle** save kiya tha. Loop ke dauraan `cur` uske aage nikal jaata hai aur `prev` aage badhta hai, to aur koi yaad nahi rakhta ki hissa kahan shuru hua tha. Hisse ki shuruaat apne alag variable me save karo.

Ye hamesha sahi kyun hai? Loop se pehle line hai `front → before → first … → back`. Loop hisse par chalaya gaya poora reversal loop hai, to `r − l + 1` rounds ke baad hissa `prev` se wapas `first` tak ulta hai, aur `cur` peeche wale hisse ki shuruaat hai. Aage ka hissa kabhi nahi badla, sivaay `before` ke arrow ke, aur peeche ka hissa bilkul nahi badla. Do stitches `before → prev` aur `first → cur` jodte hain, jo theek nayi line hai.

Ab kuch galat mod jo dekhne layak hain.

**Galat mod 1: dummy nahi, aur purana head lautana.** Bina dummy ke ek learner "`l` se pehle koi nahi" ko pehle stitch ke aas-paas ek `if` se sambhalta hai, jo theek hai, par phir `head` lautata hai. Jab `l = 1`, purana head ab position `r` par hai, to print hui line beech se shuru hoti hai aur pehle `r − 1` students kho deti hai. Sample 1 ki doosri line par ye `9 8 4` ki jagah `4` print karta hai. **Seekh: jab head badal sakta hai, to ya dummy use karo aur `dummy.next` lautao, ya naya head saaf-saaf lautao.**

**Galat mod 2: `l − 1` ki jagah `l` steps chalna.** Walk `before` ko khud position `l` par utaarti hai, to iske bajaye hissa `l + 1` se `r + 1` ulta hota hai. Sample 1 ki pehli line par ye `5 12 7 31 40 26` print karta hai. **Seekh: chhote case par steps gino. Dummy ke saath, position `p` se pehle wala node `p − 1` steps door hai.**

**Galat mod 3: doosra stitch bhoolna.** `nxt[first] = cur` ke bina hisse ka ant wahi `0` rakhta hai jo use round 1 me mila, aur position `r` ke baad sab gayab ho jaate hain. Sample 1 ki pehli line par ye `5 31 40 26 12` print karta hai. Ye tab pass hota hai jab `r = n`, isiliye peeche ke hisse wale tests chahiye. **Seekh: kat ke do sire hote hain. Block ulta karne ke baad dono silo.**

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya walk se pehle `nxt[dummy]` `head` ki taraf point karta hai? Haan.
- Kya walk dummy se theek `l − 1` steps leti hai? Haan.
- Kya `first` loop se pehle save hai? Haan.
- Kya loop theek `r − l + 1` baar chalta hai? Haan.
- Kya dono stitches hain, `nxt[before] = prev` aur `nxt[first] = cur`? Haan.
- Kya hum `nxt[dummy]` lautate hain, `head` nahi? Haan.
- Kya arrays `n + 2` slots ke saath bane hain, taaki dummy fit ho? Haan.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam chaar naamon aur do stitches me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain. Har frame hisse ke andar ek ghumaya hua arrow hai; phir ek frame wo stitches dikhata hai jo hisse ko line me wapas baandhte hain.

[[visual:march-dry-run]]

### Time complexity kya hai?

Walk `l − 1` steps leti hai, loop `r − l + 1` rounds, aur stitches `O(1)`. To line badalna `O(r)` hai, jo zyada se zyada `O(n)` hai. Padhna aur print karna `O(n)` hain. To time complexity har line ke liye `O(n)` hai, aur poore input ke liye `O(sum of n)`, zyada se zyada `5 · 10^4`.

### Space complexity kya hai?

Kuch variables aur dummy ke liye ek khaali slot: `O(1)` extra space. Brute force ko saare `n` placards ki list chahiye thi.

### Dilchasp observations

- `l = 1` aur `r = n` ke saath ye pichli samasya ka poora reversal hai, plus do stitches jo dummy aur ek `0` likhte hain.
- `l = 1` aur kisi bhi `r` ke saath, ye pichle chapter ka "pehle `k` ulte karo" kaam hai, `k = r` ke saath. Dummy purane head ke special jod ki jagah le leta hai.
- Dummy output me kabhi nahi aata. Ye machaan hai: ye isliye hai taaki "position `l` se pehle wala node" hamesha maujood rahe.
- Asli pointers ke saath tum C++ me stack par `Node dummy(0, head);` likhte, ya Java me `new Node(0, head)`, aur `dummy.next` lautate.
- Position `r` ke baad kuch bhi kabhi nahi padha jaata, sivaay us ek student ke jis par `cur` utarta hai. To ek badi line par chhote `r` ke liye kaam bahut chhota hai.

### Aam galtiyan

- `l` aur `r` ko positions ki jagah student numbers samajhna.
- `l − 1` ki jagah `l` steps chalna.
- Loop se pehle `first` save karna bhoolna.
- Do me se ek stitch chhootna.
- `l = 1` par `head` lautana.
- `n + 1` slots banana aur phir dummy `n + 1` par likhna: out-of-bounds write.
- Loop `r − l` baar chalana, jo hisse ka ek student apni jagah chhod deta hai.

### Brute force ke saath testing

Slice ulta karne wala brute force stress test ka swabhavik saathi hai. Shuffled lines, `1` se `3` jaisi chhoti values, aur ek input me kai chhoti lines use karo. Har tarah ka hissa milao: `l = 1`, `r = n`, dono, `l = r`, aur random. Purane head wala bug sirf tab dikhta hai jab `l = 1` aur `r > 1`, chhoota stitch sirf `r < n` par, aur extra step sirf tab jab hissa aakhir tak na pahunche, to har tarah aana chahiye.

### Hamare tests kaunse edge cases jaanchte hain

Ek student, do students ulte aur bina ulte, poori line, `l = 1` ke saath `r < n`, `r = n` ke saath `l > 1`, aage, beech aur peeche `l = r`, seedhi line, barabar placards, sabse bada placard `10^6`, ek input me `10^4` chhoti lines, aur lambe aur chhote hisson ke saath `5 · 10^4` students ki akeli lines.

### Interview follow-ups

- "Khaali slot ke bina karo." Asli dummy node use karo, ya us link ka pointer rakho jise tumhe dobara likhna hai (C++ me `Node**`), jo `l = 1` par head variable hai.
- "Ab kai reversals, ek ke baad ek." Har ek badli hui line par yahi function phir se hai. Agar hisse lambe hain, to `l` tak ki walk jud jaati hai; is chapter ki agli samasyayein us keemat ko dekhti hain.
- "Har `k` ka block ulta karo." Steps 3 aur 4 ko group ke baad group dohraao, har group ke baad `before` ko purane `first` par le jaate hue.

**Reflection: chain ka ek hissa ulta karne ke liye, uske theek pehle wale node par khade ho (dummy pakka karta hai ki ek ho), hisse ka pehla node save karo, jaana-pehchaana loop chalao, aur dono sire silo.**
