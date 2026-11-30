## Samasya

**`n` shelves hain, aur shelf `i` par `k_i` items hain, isliye shelves ki lambai alag-alag hai aur kuch khaali hain. Har sawaal `s p` ke liye shelf `s` ka `p`-th item print karo, ya `OUT` agar wo shelf bahut chhoti hai. `itemAt(shelves, s, p)` likho.**

```text
Input            Output
3                30
4 12 7 30 5      OUT
0                41
2 99 41          OUT
5                99
1 3
2 1
3 2
1 5
3 1
```

Shelf 1 `12 7 30 5` hai, isliye uska 3rd item `30` hai aur uska koi 5th item nahi. Shelf 2 khaali hai, isliye uska 1st item bhi `OUT` hai. Shelf 3 `99 41` hai.

## Samasya samjho

Turant code par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galti kam hogi.

> **Note:** Interview me code likhne se pehle apne sawaal poochho. Jab data rows me aata hai, to poochho "**kya saari rows ki lambai same hai?**" Jawab poora data structure tay karta hai.

Chalo statement ko uske **key hisson** me todte hain:

- Hume `n` shelves milti hain. Har shelf ki line **apni ginti `k_i`** se shuru hoti hai, phir items.
- Alag shelves ki gintiyan **alag** hain, aur `k_i` **0** bhi ho sakta hai.
- Phir `q` sawaal aate hain. Sawaal `s p` shelf `s` par left se `p`-th item maangta hai.
- `s` aur `p` dono **1 se gine** jaate hain. Hamare boxes 0 se gine jaate hain. Ye zaroori hai.
- Agar shelf `s` par `p` se kam items hain, to jawab `OUT` hai.

Koi logic likhne se pehle, chalo us function ka dhaancha likhte hain jise hum bharenge:

```cpp
long long itemAt(const vector<vector<long long>>& shelves, int s, int p) {
    // the p-th item of shelf s (both from 1), or -1 if there is none
}
```

Harness shelves ko `shelves` me padhta hai, jo lists ki list hai, har sawaal ke liye `itemAt` bulata hai, aur `-1` milne par `OUT` print karta hai. Item codes kam se kam 1 hain, isliye `-1` kabhi asli item nahi ho sakta. Andar ka code abhi nahi pata, par theek pata hai ki kya jaata hai aur kya aata hai.

### Shelves ke baare me sawaal

- Kya shelf khaali ho sakti hai? **Haan**, uski line bas `0` hai.
- Kya ek shelf bahut lambi ho sakti hai? **Haan.** Ek shelf 5·10^4 me se lagbhag saare items rakh sakti hai.
- Kya bahut saari shelves ho sakti hain? **Haan**, 10^4 tak.
- Kya do items barabar ho sakte hain? **Haan.** Yahan isse farak nahi padta; hum position se jawab dete hain.

> **Note:** Aakhri do jawab saath rakho. Agar hum har shelf ki ek row aur sabse lambi shelf ki width wala grid banaate, to wo 5·10^4 boxes ki 10^4 rows ho sakti thi: 5·10^8 boxes, `long long` me lagbhag 4 GB. Ye kisi bhi memory limit se bahut aage hai, aur iska lagbhag sab kuch khaali hota.

### Sawaalon ke baare me sawaal

- Kya `s` hamesha asli shelf hai? **Haan**, `1 ≤ s ≤ n`.
- Kya `p` shelf se bada ho sakta hai? **Haan.** Wahi `OUT` wala case hai.
- Kya `p`, `n` se bada ho sakta hai? **Haan**, 10^5 tak. Lambi shelf par item 6 ho sakta hai chahe sirf 2 shelves hon.
- Kya `p` kabhi 0 hai? **Nahi.**

### Output ke baare me sawaal

- Har sawaal ki ek line, kram me: item ya `OUT`.
- Hamesha kam se kam ek sawaal hota hai.

Ab input aur output samajh aa gaye. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples dekhte hain.

```text
shelves: 12 7 30 5 | (empty) | 99 41
1 3 -> 30,  2 1 -> OUT,  3 2 -> 41,  1 5 -> OUT,  3 1 -> 99
```

**Kyun ye example?** Isme ek lambi shelf, ek khaali shelf aur ek chhoti shelf hai, aur aise sawaal hain jo item par lagte hain, khaali shelf par lagte hain, aur ant se ek aage jaate hain. Ye hamara pehla sample hai.

```text
shelves: 1000000 | 1 2 3 4 5 6
2 6 -> 6,  2 3 -> 3,  1 2 -> OUT,  1 1 -> 1000000
```

**Kyun ye example?** Shelf 2 par 6 items hain par shelves sirf 2 hain. Ye us code ko pakadta hai jo `p` ko `n` se milata hai.

```text
shelves: 7 | (empty) | (empty) | (empty) | (empty)
1 1 -> 7,  1 2 -> OUT,  1 5 -> OUT
```

**Kyun ye example?** Yahan `p = 2`, `n = 5` se zyada nahi, phir bhi shelf 1 par sirf ek item hai. Jo code `p <= n` jaanchta hai, wo shelf 1 ke ant ke aage padhta hai.

```text
shelves: 1 2 3 4
1 1 -> 1,  1 2 -> 2,  1 3 -> 3,  1 4 -> 4
```

**Kyun ye example?** Ek shelf ka har item kram me. Agar code box `p - 1` ki jagah box `p` padhta hai, to har jawab ek se khisak jaata hai aur aakhri `OUT` ban jaata hai.

Haath se chalane ke liye hum pehla example lenge. Isme har tarah ka sawaal hai aur ye itna chhota hai ki dimaag me rakh sako.

Kuch observations:

- Har shelf ek list hai jiski lambai hume tabhi pata chalti hai jab uski line padhte hain. Yahi **dynamic list** hai.
- Saari shelves mila kar aisi lists ki ek list hain, har shelf ki ek, har ek **utni lambi jitni zaroorat**. Is shakal ko **jagged array** kehte hain: ek 2D array jiski rows ki lambai alag-alag hai.
- Ek sawaal sirf **ek shelf** ko chhoota hai, aur uske andar sirf **ek box** ko.
- "Kya `p`-th item hai?" ka jawab sirf `p` aur **us ek shelf ke size** par tika hai.

Store karne ke baare me sochne se pehle, chalo padhne ko dekhte hain, kyunki yahan ye aasan hissa hai. Har shelf ki line **apni ginti `k_i` se shuru hoti hai**. To hum `cin >> k` se `k_i` padhte hain, aur phir theek pata hai ki is shelf ke kitne numbers hain: hum `cin >>` se `k_i` aur numbers padhte hain. Newlines se koi farak nahi padta, kyunki ginti pehle hi bata deti hai ki shelf kahan khatam hoti hai. Ise us input se milao jahan line me koi ginti nahi: wahan line break hi akela nishaan hai, aur hume poori lines padhni padtin. **Input ka format batata hai ki use kaise padho: aage ginti ho to "numbers padho", ginti na ho to "lines padho".**

Sawaalon ka kya? Shelves padhte waqt hum unke jawab nahi de sakte, kyunki wo saari shelves ke baad aate hain. Aur ek shelf ke baare me kai baar poocha ja sakta hai. Isliye hume har shelf ant tak **rakhni** padegi. Bas ek sawaal bacha: kis shakal me?

### Brute force

Ek seedha idea jo 2D sochna bachata hai: har item ko ek flat list me triple (shelf, position, item) ki tarah daalo. Har sawaal ke liye poori list par chalo aur sahi shelf aur position wala triple dhoondho.

```python
triples = []
for s in range(1, n + 1):
    for j in range(k[s]):
        triples.append((s, j + 1, item))
# question s p: walk all triples, print the item of the one with (s, p), else OUT
```

Ye sahi hai, aur jab koi triple match na ho to `OUT` apne aap aata hai. Par har sawaal saare 5·10^4 triples par chal sakta hai, aur 2·10^4 sawaalon ke saath ye 10^9 kadam hain. Bahut dheema. List ko pehle se pata hai ki har shelf kahan shuru hoti hai; hum wo jaankari phenk rahe hain.

### Optimal

**Kadam 1: har shelf ko uski apni list me rakho.** Shelf `i` padhte waqt hum ek khaali list shuru karte hain, `push_back` se usme `k_i` numbers padhte hain, aur phir poori list ko `shelves` me push karte hain.

```python
shelves = []
for _ in range(n):
    k = int(data[pos])
    pos += 1
    shelf = []
    for j in range(k):
        shelf.append(int(data[pos + j]))
    pos += k
    shelves.append(shelf)
```

C++ me `vector<vector<long long>> shelves;` aur loop ke andar `vector<long long> shelf;`, `shelf.push_back(x);`, phir `shelves.push_back(shelf);`. Java me `ArrayList<ArrayList<Long>> shelves = new ArrayList<>();`, `ArrayList<Long> shelf = new ArrayList<>();`, `shelf.add(x);`, `shelves.add(shelf);`. Khaali shelf bas ek khaali list ban jaati hai. Memory theek items ki ginti jitni hai, plus har shelf ka thoda sa, un boxes ke liye kuch nahi jo hain hi nahi.

> **Note:** Java me `shelves.add(shelf)` us list ka **reference** rakhta hai. Yahan ye theek hai kyunki loop ke har chakkar me hum naya `shelf` banate hain. Agar tum loop ke bahar ek list banate aur har baar use clear karte, to har shelf usi ek list ki taraf ishaara karti.

**Kadam 2: sawaal ka jawab.** Shelf `s`, `shelves` ke box `s - 1` me rehti hai. Us shelf ka item `p` box `p - 1` me rehta hai. Item tab hai jab `p - 1` ek asli box ho, yaani jab `p - 1 < size`, jo `p ≤ size` jaisa hi hai.

```python
def item_at(shelves, s, p):
    shelf = shelves[s - 1]
    if p > len(shelf):
        return -1
    return shelf[p - 1]
```

Chalo pehle example par ise haath se chalate hain, index 0 se:

- `n = 3` padho. Shelf 1: `k = 4`, list `12 7 30 5`. Shelf 2: `k = 0`, khaali list. Shelf 3: `k = 2`, list `99 41`. To `shelves` me 4, 0 aur 2 lambai ki rows hain.
- Sawaal `1 3`: `shelf = shelves[0]`, size 4. Kya `3 > 4`? Nahi. Box 2 lautao: `30`.
- Sawaal `2 1`: `shelf = shelves[1]`, size 0. Kya `1 > 0`? Haan. `-1` lautao, `OUT` print karo.
- Sawaal `3 2`: `shelves[2]`, size 2. `2 > 2`? Nahi. Box 1: `41`.
- Sawaal `1 5`: `shelves[0]`, size 4. `5 > 4`? Haan. `OUT`.
- Sawaal `3 1`: `shelves[2]`, size 2. `1 > 2`? Nahi. Box 0: `99`.

Output `30 OUT 41 OUT 99` mil gaya.

Ab galat raaste. Har ek aisa program hai jo log sach me likhte hain.

**Galat raasta 1: har shelf ke liye ek fixed width.** Pichhle chapters me 2D array ek grid tha: `long long shelf[10001][1000]`, har row 1000 boxes chaudi. Ye surakshit lagta hai kyunki "koi shelf 1000 se lambi nahi hogi". Par ek shelf 25,000 items rakh sakti hai. Us shelf ka item 1000 padhna `shelf[i][1000]` likhta hai, jo row `i` ka box nahi. C++ me koi jaanch nahi: write agli shelf ki row me girta hai, aur jab agli shelf padhi jaati hai, to wo un items ko overwrite kar deti hai. Baad me lambi shelf ke item 1500 ka sawaal kisi doosri shelf ka item paata hai, ya program crash hota hai. Ye undefined behaviour hai, isliye nateeja machine se machine badal sakta hai. **Seekh: jab rows ki lambai alag ho, to har row ko uski apni list do.**

**Galat raasta 2: `p` ko `n` se milana.** "`n` shelves hain, to `p` zyada se zyada `n` hona chahiye." Ye 2D shakal ki do dishaon ko mila deta hai. `n` **rows** ginta hai; `p` **ek row** ke saath chalta hai. Teesre example par sawaal `1 2` test `2 <= 5` paar kar leta hai, aur phir `shelves.get(0).get(1)` size 1 ki list se box 1 maangta hai. Java `IndexOutOfBoundsException` ke saath ruk jaata hai. Doosre example par `2 6` test `6 <= 2` me fail hota hai aur `OUT` print karta hai, jabki item `6` wahin hai. **Seekh: index ko us list ke size se jaancho jise tum padhne wale ho, kabhi kisi aur number se nahi jo bas paas me ho.**

**Galat raasta 3: `p` ko box number maanna.** Code `shelf[p]` padhta hai aur `p < len(shelf)` jaanchta hai. Saaf dikhta hai, par `p` 1 se gina jaata hai. Chauthe example par sawaal `1 1` `1` ki jagah `2` lautata hai, aur `1 4` `OUT` lautata hai jabki shelf par 4 items hain. **Seekh: jis pal "1 se gina" number "0 se box" se mile, ek hi jagah ek baar 1 ghatao.**

> **Note:** Dekho galat raasta 1 har us test me pass hai jahan koi shelf 1000 se lambi nahi, aur galat raasta 2 har us test me pass hai jahan shelves lambi hain aur `n` bada hai. Hamare hidden tests me ek shelf hai jo saare items ka aadha rakhti hai, aur kai chhoti shelves jinme `p`, `k_s` aur `n` ke beech hai.

Chalo seekh ko dohraate hain:

1. Alag lambai ki rows lists ki list me rakhi jaati hain, ek jagged array.
2. Har row padhte waqt `push_back` / `add` se banti hai, kyunki uski lambai tabhi pata chalti hai.
3. Sawaal do kadam hai: row `s - 1` chuno, phir `p` ko **usi row ke** size se jaancho.
4. "1 se gina" se "0 se box" me theek ek baar badlo: `s - 1` aur `p - 1`.

## Code likho

Agar examples aur plan ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

- Kya har shelf ko uske items padhne se pehle ek **nayi** khaali list milti hai? Haan, wo loop ke andar banti hai.
- Kya khaali shelf bhi push hoti hai, taaki shelf numbers na khiskein? Haan, `k = 0` ek khaali list push karta hai.
- Kya check `p > shelf.size()` hai, shelf `s` ke size ke saath? Haan.
- Kya hum box `p - 1` aur row `s - 1` padhte hain? Haan.
- Kya `-1` "koi item nahi" ke liye surakshit hai? Haan, har item code kam se kam 1 hai.

C++ me `itemAt` `const vector<vector<long long>>& shelves` leta hai. `&` maayne rakhta hai: iske bina har sawaal saari shelves copy karta, 2·10^4 baar 5·10^4 items. `const &` ke saath function sirf caller ka data dekhta hai. Andar `const vector<long long>& shelf = shelves[s - 1];` ek row ko bina copy kiye naam deta hai.

`itemAt` khud `OUT` print karne ki jagah `-1` kyun lautata hai? Kyunki jo function sirf **jawab deta** hai, use test karna aur dobara use karna aasan hai: koi doosra program wahi function poochh kar gaayab boxes gin sakta hai, beech me kisi printing ke bina. Jawab screen par kaisa dikhe, ye harness tay karta hai.

[[code-tabs]]

Dekho ye hissa kitna chhota hai. Asli kaam sochne me tha.

## Jaancho aur seekho

Chalo pehle sample par code ko dekhte hain: teeno shelves apni lambai ke saath banti hain, aur phir har sawaal ek shelf jaanchta hai.

[[visual:jagged-shelves-dry-run]]

### Time complexity kya hai?

Padhne aur rakhne me har item ka ek kadam aur har shelf ka ek kadam lagta hai, `O(total + n)`. Har sawaal do array lookups aur ek tulna hai, `O(1)`, isliye saare sawaal `O(q)` lete hain. Time complexity `O(total + n + q)` hai.

### Space complexity kya hai?

`O(total + n)`: har item ek baar, plus har shelf ki list ka ek chhota header. Fixed grid ko `n` guna sabse lambi shelf chahiye hota, jo das hazaar guna zyada ho sakta hai.

### Dilchasp observations

- 2D array ka rectangle hona zaroori nahi. Lists ki list kisi bhi shakal ki ho sakti hai, aur sirf utna kharcha karti hai jitna rakhti hai.
- "Kya item `p` hai?" wahi bounds check hai jo kisi bhi 1D list ka; nayi baat bas ye hai ki pehle **kaunsi** list chunni hai.
- Hamare C solution me badhti lists nahi hain, isliye wo saare items ek flat array me rakhta hai aur yaad rakhta hai ki har shelf kahan **shuru** hoti hai. Shelf `s` `start[s - 1]` se `start[s] - 1` tak chalti hai, aur uska size dono ka fark hai. Isi tarah ek jagged array memory ke ek block me reh sakta hai.
- Brute force ke paas saari jaankari thi, par galat shakal me. Data ki shakal badalne se har sawaal ek kadam ka ho gaya.
- Is samasya ke do size alag kaam karte hain: `n` (kitni rows) pehli line se tay hota hai, jabki har `k_i` (ek row kitni lambi) tabhi tay hota hai jab uski line padhi jaati hai. Jagged array dono rakhta hai: `shelves.size()` `n` hai, aur `shelves[i].size()` `k_i` hai.

### Aam galtiyan

- Saari shelves ke liye ek fixed width.
- `p` ko `n` se milana.
- `p - 1` ki jagah box `p` padhna, ya `s - 1` ki jagah row `s`.
- Khaali shelves push na karna, jisse shelf numbers khisak jaate hain.
- C++ me `shelves` ko `itemAt` me value se bhejna.
- Java me har shelf ke liye ek hi list dobara use karna.

### Hamare tests kaunse edge cases jaanchte hain

Ek khaali shelf, saari shelves khaali, saare 5·10^4 items ka aadha rakhne wali ek shelf, `p = k_s` aur `p = k_s + 1`, 10^5 tak `p`, item maujood hote hue `n` se bada `p`, item gaayab hote hue `n` se zyada nahi `p`, barabar items, 10^4 shelves aur 2·10^4 sawaal.

### Interview follow-ups

- "Agar shelves badal bhi sakti to: shelf `s` ke right end par ek item jodo?" Ye `shelves[s - 1].push_back(x)` hai, average me `O(1)`. Jagged list ise aaram se sambhalti hai; flat C layout ko shelf `s` ke baad ka sab kuch khiskaana padta.
- "Agar sawaal right se gina `p`-th item maangta to?" Wo box `size - p` hai, wahi check `p ≤ size` ke saath.
- "Kya bata sakte ho 'kis shelf par sabse zyada items hain?'" Shelves par ek baar chalo aur sabse bada size rakho, shelf 1 se shuru karke.
- "Agar 10^6 sawaal hote to?" Har sawaal ab bhi `O(1)` hai; sirf padhne aur print karne ka kharcha badhta hai, isliye tez input lo aur output ek string me banao, jaise hamare references karte hain.
- "Agar wahi box baar-baar poocha jaaye to?" Kuch badalna nahi: lookup shelves ko nahi badalta, isliye jawab har baar wahi hai. Isiliye `itemAt` shelves ko `const &` ki tarah le sakta hai.

**Reflection naye idea ko purane se jodta hai: jagged array 1D lists ki ek 1D list hai, isliye ek list ka har niyam (size, bounds, 0 se ginna) ab bhi lagta hai, ek baar row ke liye aur ek baar box ke liye.**
