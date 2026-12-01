## Samasya

**`t` test cases hain. Har ek me `n` codes ki ek row ko sabse kam contiguous blocks me kaato, taaki har block ke andar saare codes pairwise distinct hon. Blocks ki ginti aur har block ki length print karo. Agar kai splits sabse kam blocks use karein, to unme se koi bhi print karo.**

```
Input:
3
7
1 2 3 1 4 2 5
4
2 2 2 2
5
1 2 1 2 1

Output:
2
3 4
4
1 1 1 1
3
2 2 1
```

Pehli row `1 2 3` aur `1 4 2 5` me bant-ti hai: 2 blocks, aur 1 block namumkin hai kyunki 1 do baar aata hai. Doosri row ko 1 code ke 4 blocks chahiye. Teesri row me koi 2 barabar padosi nahi, par 1 poore 3 baar aata hai, isliye use phir bhi 3 blocks chahiye.

## Samasya samjho

**Statement padhna.** Yahan idea chhota hai. Ise tay karne wale 5 shabd hain **contiguous**, **pairwise distinct**, **smallest**, **print any**, aur limit **`a_i ≤ n`**. Har ek ya to algorithm ko shape deta hai ya kisi lalchaane wale galat tareeke ko rokta hai.

Kahaani Nashik ki ek beej ki dukaan hai. Counter par packets ek row me khade hain, har ek par variety code. Dukaandaar row ko baayen se daayen boxes me pack karti hai, aur kisi box me ek hi variety ke 2 packets nahi ho sakte. Wo jitne kam ho sakein utne boxes chahti hai. Kahaani chhodo aur task rakho: array ko sabse kam contiguous blocks me baanto, jahan block ke andar koi value repeat na ho.

Shabd, 1-1 karke:

- **Contiguous.** Har block padosiyon ka ek hissa hai. Hum packets apni marzi se nahi chunte; sirf ye chunte hain ki row kahan kaatni hai. To ek split bas cut points ki list hai, aur hum use block lengths se, baayen se daayen, bata sakte hain.
- **Pairwise distinct.** Block ke andar **har 2** codes alag hain, sirf har 2 padosi nahi. `1 2 1` me koi barabar padosi nahi, phir bhi ye pairwise distinct nahi, kyunki pehla aur aakhri code dono 1 hain.
- **Smallest number of blocks.** Hum minimise kar rahe hain. Koi na koi jawab hamesha hai (length 1 ke blocks hamesha chalte hain), to sawaal sirf ye hai ki kitne kam.
- **Print any.** Sabse chhoti ginti unique hai, par split aksar nahi. `1 2 3 1 4 2 5` ke liye `1 2 3 | 1 4 2 5` aur `1 2 | 3 1 4 2 5` dono 2 blocks use karte hain. Statement har sahi split maanta hai, aur ek checker program tumhara test karta hai: ginti sabse chhoti ho, lengths milkar `n` hon, aur har block pairwise distinct ho.

Phir limits:

- `t` 10^4 tak hai, aur saare tests ka `n` milakar zyaada se zyaada 2·10^5 hai.
- Har code `1 ≤ a_i ≤ n` follow karta hai. Ye ek tohfa hai. Code ek chhota number hai, to wo array index ban sakta hai: `n + 1` size ka seen-array turant bata deta hai ki code khule block me pehle se hai ya nahi. Hashing ki zaroorat nahi.

Galat solutions ke peeche ki galat padhaai:

- "Pairwise distinct" ko "pichhle code se alag" padhna.
- "Naya block shuru hota hai" ko "chalte raho" padhna, purane block ke codes bhule bina.
- "Seen-array use karo" ko "har naye block par poora array saaf karo" padhna.

> **Note:** "Pairwise" ka matlab "har jode ke liye". Jab statement kahe ki kisi group ke elements pairwise distinct hain, to group ke har 2 elements ko compare hote socho, sirf saath khade elements ko nahi.

Hal ka dhaancha:

```
read t -> for each test: walk the codes, cut when needed -> print the count and the lengths
```

## Hal tak pahuncho

Examples haath se karte hain, edge cases jama karte hain, ek brute force likhte hain jo har split try kare, aur phir prove karte hain ki ek simple greedy utna hi achcha hai.

**Example 1:** `1 2 3 1 4 2 5` → 2 blocks.

**Kyun ye example?** Ye dikhata hai ki split unique nahi hai. Baayen se chalo: `1 2 3` theek hai, phir doosra 1 repeat hoga, to usse pehle kaato. Naya block `1 4 2 5` kabhi code repeat nahi karta. 2 blocks. Kam namumkin hai: 1 block me 1 do baar hoga. Par `1 2 | 3 1 4 2 5` me bhi 2 blocks hain, aur wo bhi sahi hai. Isiliye output "print any" kehta hai.

**Example 2:** `2 2 2 2` → 4 blocks.

**Kyun ye example?** Blocks ki ginti ke liye ye worst case hai: har code same hai, to har block ki length 1 hai, aur `n` blocks hain. Ye example yaad rakho jab hum ginenge ki har naya block kitna kaam leta hai.

**Example 3:** `1 2 1 2 1` → 3 blocks.

**Kyun ye example?** Isme koi 2 barabar padosi hain hi nahi, to jo program sirf padosi compare kare wo 1 block rakhta hai. Par 1 poore 3 baar aata hai, aur 1 ki 3 copies ko 3 alag blocks chahiye. Greedy walk `1 2 | 1 2 | 1` deti hai.

**Example 4:** `3 1 2 3 1 2` → 2 blocks.

**Kyun ye example?** Jawab `3 1 2 | 3 1 2` hai. Jo program doosre 3 se pehle kaate par pehla block na bhoole, wo phir 1 aur 2 ko bhi repeat samjhega, aur baar-baar kaatega: 4 blocks.

Edge cases, kisi bhi code se pehle:

- `n = 1`: length 1 ka 1 block.
- Saare codes alag: length `n` ka 1 block.
- Saare codes barabar: length 1 ke `n` blocks.
- Jo code `c` baar aata hai use kam se kam `c` blocks chahiye, kyunki 2 copies kabhi ek block share nahi kar sakti. To jawab kisi bhi code ki copies ki sabse badi ginti se kam nahi. (Ye zyaada ho sakta hai: `1 2 2 1` ko is niyam se 2 chahiye, aur 2 sach me kaafi hain.)

### Brute force

Har split try karo. 2 padosiyon ke beech hum ya to kaatte hain ya nahi, to 2^(n-1) splits hain. Har 1 ke liye har block check karo, aur sabse chhoti valid ginti rakho. Utna hi saaf version ek chhota dynamic programme hai: `best[i]` pehle `i` codes ke liye sabse kam blocks hain, aur hum har mumkin aakhri block `a[j..i-1]` try karte hain:

```
best[0] = 0
for i = 1 .. n:
    best[i] = min over j < i with a[j..i-1] pairwise distinct of best[j] + 1
answer = best[n]
```

Hamara brute theek yahi karta hai, har block ko ek set se check karke. Iska kharcha lagbhag `n^3` steps hai: 10 codes ke liye theek, 2·10^5 ke liye bekaar.

### Optimal

Ye raha natural greedy: current block ko tab tak khula rakho jab tak wo badh sake. Codes ko baayen se daayen chalo. Agar agla code khule block me nahi hai, use jodo. Agar hai, to block ko usse theek pehle band karo aur is code se naya block shuru karo.

```
start = 0
for i = 0 .. n-1:
    if a[i] is in the open block:
        close the block a[start..i-1], length i - start
        start = i            // the new block starts with a[i]
    put a[i] into the open block
close the last block a[start..n-1]
```

**Greedy sabse chhota kyun hai?** Greedy split ko kisi bhi doosre valid split se compare karo. Maan lo greedy blocks positions `g_1 < g_2 < ...` par khatam hote hain aur doosre blocks `o_1 < o_2 < ...` par. Hum dikhate hain ki har `i` ke liye `g_i ≥ o_i`: greedy kabhi peeche nahi.

- `i = 1` ke liye: greedy pehla block jitna lamba ho sake utna banata hai, to wo kam se kam wahan khatam hota hai jahan koi bhi valid pehla block: `g_1 ≥ o_1`.
- Kadam: maan lo `g_(i-1) ≥ o_(i-1)`. Doosre split ka block `i` positions `o_(i-1) + 1 .. o_i` cover karta hai aur pairwise distinct hai. Greedy ka block `i` `g_(i-1) + 1` se shuru hota hai, jo `o_(i-1) + 1` par ya uske baad hai. To `g_(i-1) + 1` se `o_i` tak ka hissa ek pairwise distinct block ka tukda hai, aur aise block ka tukda bhi pairwise distinct hota hai. Isliye greedy kam se kam `o_i` tak pahunch sakta hai, aur wo tabhi rukta hai jab rukna pade: `g_i ≥ o_i`.

To jab doosra split `k` blocks ke baad `n` par khatam hota hai, greedy bhi khatam ho chuka hota hai, zyaada se zyaada `k` blocks ke saath. Greedy optimal hai.

**Galat mod 1: sirf padosi compare karo.** Bahut log "distinct" padh kar sochte hain "lagaataar 2 barabar codes nahi". Wo sirf wahan kaatte hain jahan `a[i] == a[i-1]`. **Lekin ye galat jawab deta hai!** Example 3, `1 2 1 2 1`, par koi 2 padosi barabar nahi, to ye length 5 ka 1 block rakhta hai, aur us block me 1 teen baar hai. Sahi jawab 3 blocks hai. Shabd "pairwise" tha, aur pairwise ka matlab har joda.

Ab khula block. Hume jaldi poochhna hai "kya `a[i]` khule block me hai?". Kyunki `1 ≤ a_i ≤ n`, seen-array iska jawab deta hai: `seen[v]` true hai jab `v` khule block me hai. Sawaal sirf ye hai ki block band hone par use khaali kaise karein.

**Galat mod 2: blocks ke beech kabhi khaali mat karo.** Agar program kaatta hai par purane marks rakhta hai, to test me pehle kahin bhi aaya har code ab repeat lagta hai. Example 4, `3 1 2 3 1 2`, par ye doosre 3 se pehle kaatta hai, phir 1 dekhta hai (pehle block se abhi bhi marked) aur phir kaatta hai, phir 2 ke liye bhi wahi. Ye 2 ki jagah 4 blocks print karta hai. Checker ise turant reject karta hai, kyunki 4 sabse chhoti ginti nahi.

**Galat mod 3: har cut par poora array khaali karo.** Ye jawab theek kar deta hai: har naye block par `memset(seen, 0, sizeof seen)`, `int seen[200001]` ke saath. Ab gino. Example 2 ne sikhaya ki barabar codes ki row me `n` blocks hote hain. `n` = 2·10^5 par ye 800 kilobytes ke 2·10^5 clears hain, lagbhag 1.6·10^11 bytes. Hamari machine par is program ko us 1 test ke liye lagbhag 3 seconds lage, aur limit 1 second hai. `n` ka sum chhota hai, par blocks ki ginti `n` jitni badi ho sakti hai, aur yahan har block ka kaam poore array ke size jitna tha.

**Sahi tareeka: sirf wahi saaf karo jo block ne use kiya.** Jab block `a[start..i-1]` band ho, to theek unhi codes ke liye `seen` ko false karo: `for j = start .. i-1: seen[a[j]] = false`. Har code ek baar set hota hai jab wo block me aata hai aur ek baar saaf hota hai jab uska block band hota hai. To ek test ki saari safaai `n` leti hai, aur saare tests par `n` ka sum. Test ke end me hum aakhri block bhi saaf karte hain, taaki agla test saaf shuru ho.

> **Note:** Multi-test problems ka reset niyam 1 test ke andar bhi kaam karta hai. Jo bhi cheez kai baar "phir se shuru" hoti hai (ek test, ek block, ek window), wo sirf wahi saaf kare jo usne chhua. Har restart par poore array ka size kabhi mat chukao.

Ek aur saaf tareeka: true/false ki jagah block number rakho. `seen[v] = id`, us block ka jahan `v` aakhri baar rakha gaya, aur "`v` khule block me hai" ka matlab `seen[v] == id`. Naya block bas `id = id + 1` karta hai. Kuch bhi kabhi saaf nahi hota, tests ke beech bhi nahi, jab tak `id` badhta rahe.

**C++.** Global `static bool seen[200001]` aur har test ke liye lengths ka `vector<int>`. Har test ki 2 lines ek `string` me banao aur end me sab ek baar print karo. Har block ke liye `std::set` ya `unordered_set` bhi sahi hoga, bas har baar naya 1 banao ya aise set par `clear()` bulao jisme sirf block ke codes hon; par yahan seedha array zyaada simple aur tez hai.

**Java.** `boolean[] seen = new boolean[200001]` ek baar. Har block par poore array par `Arrays.fill` se bacho. `HashSet.clear()` se bhi savdhaan raho: ye poori andar wali table khaali karta hai, aur table utni hi badi rehti hai jitna sabse bada set usne kabhi rakha. 1 lambe block ke baad, har agla `clear()` phir wahi badi table ka kharcha leta hai, jo bhes badla hua wahi jaal hai. Output ke liye `StringBuilder` use karo.

**Python.** Seen-array `False` ki list ki tarah, block ke apne codes par saaf. Har block ke liye naya `set()` bhi theek hoga: use banane ka kharcha kuch nahi, aur bharne ka kharcha block ki length.

## Code likho

Type karne se pehle check karo:

- Kya test `seen[a[i]]` `a[i]` ko mark karne se **pehle** hota hai?
- Cut par kya theek codes `a[start..i-1]` saaf hote hain, aur kya naya block `i` se shuru hota hai?
- Kya loop ke baad aakhri block band aur saaf hota hai?
- Kya har test 2 lines print karta hai: ginti, phir lengths?

[[code-tabs]]

Saare 5 versions codes par ek baar chalte hain. Jab koi code pehle se marked ho, wo khule block ke codes saaf karte hain, uski length `i - start` note karte hain, aur `start` ko `i` par le jaate hain. Phir har code khule block ke hisse ki tarah mark hota hai. Loop ke baad aakhri block saaf aur note hota hai, aur 2 lines output me jaati hain.

## Jaancho aur seekho

Chalo Python version ko sample 1 par dekhte hain, jisme 3 rows hain.

[[visual:blocks-dry-run]]

Row 1 `1 2 3 1 4 2 5` hai. Codes 1, 2 aur 3 block me aate hain. Chautha code, 1, pehle se marked hai, to length 3 ka block band hota hai aur sirf 1, 2 aur 3 saaf hote hain. Naya block bina repeat ke 1, 4, 2 aur 5 leta hai. Row lengths `3 4` ke saath khatam hoti hai. Row 2 `2 2 2 2` hai: pehle ke baad har code repeat hai, to 3 cuts, aur lengths `1 1 1 1` hain. Row 3 `1 2 1 2 1` hai: teesre aur paanchve code se pehle cuts, lengths `2 2 1`.

Ab edge cases haath se:

- `1`: koi cut nahi, length 1 ka 1 block.
- `1 2 3 4 5 6`: koi cut nahi, length 6 ka 1 block.
- `1 2 3 4 5 1`: aakhri 1 se pehle cut, lengths `5 1`.
- `3 1 2 3 1 2`: doosre 3 se pehle cut 3, 1 aur 2 ko saaf karta hai; naye block `3 1 2` me koi repeat nahi. Lengths `3 3`.

Kyunki kai splits sahi hain, stress test outputs ko `cmp` se compare nahi kar sakta. Wo checker chalata hai: brute force sabse chhoti ginti deta hai, aur checker hamara split usse test karta hai.

```
for i in $(seq 1 200); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  python3 checker.py t.in a.out b.out > /dev/null || { echo "rejected on seed $i"; cat t.in; break; }
done
```

Hamara solution saare 200 inputs par accept hua. Sirf-padosi wala version unme se 164 par reject hua, aur blocks ke beech kabhi saaf na karne wala 157 par. Poora array saaf karne wala version saare 200 pass kar gaya: uske jawab sahi hain, aur tiny rows par kuch clears ka kharcha lagbhag kuch nahi. Sirf 2·10^5 barabar codes wali row uska kharcha dikhati hai.

> **Note:** Jab statement "print any" kahe, to judge checker use karta hai, aur tumhare stress test ko bhi karna chahiye. Apna output brute force ke output se character by character compare karna galat errors dikhayega jab bhi 2 programs alag sahi splits chunein.

**Time complexity:** O(`n` ka sum). Har code ek baar padha, ek baar mark aur ek baar saaf hota hai.

**Space complexity:** seen-array ke liye O(max `n`), plus current row aur uski lengths.

Dilchasp baatein:

- **Greedy kabhi peeche nahi.** Proof greedy block ends ko kisi bhi doosre split se, 1 block ek baar me, compare karta hai. Yahi "aage rehta hai" argument kai greedy algorithms prove karta hai.
- **Muft ki lower bound.** Jawab kam se kam 1 code ki copies ki sabse badi ginti hai. Ye hamesha uske barabar nahi, isiliye hume walk chahiye, sirf ginti nahi.
- **Chhote codes ek ishaara hain.** `1 ≤ a_i ≤ n` statement me isliye hai taaki seedha array hash set ki jagah le sake.

Humne kaise test kiya:

- Brute force, har aakhri block par ek dynamic programme, ne tiny rows ke liye sabse chhoti ginti di, aur checker ne hamare splits usse test kiye.
- `1 2 1 2 1` jaisi rows aur cycles me repeat hote codes sirf-padosi checks pakadte hain.
- Do baar likhe runs se bani rows, jaise `3 1 2 3 1 2`, blocks ke beech missing reset pakadti hain.
- 2·10^5 barabar codes ki row, jisme 2·10^5 blocks hain, har block par poora clear pakadti hai.
- 10^4 chhoti rows tests ke beech reset check karti hain.

Aam galtiyan:

- Sirf padosi compare karna.
- Cut par khule block ke codes saaf na karna.
- Har cut par poora array, ya bada hash set, saaf karna.
- Aakhri block note karna bhoolna.
- Jab statement lengths maange tab cut positions ya block ends print karna.

Is chapter ki related problems: `many-tests-light-reset` (wahi halka reset, tests ke beech) aur `any-valid-pair` (checker wali ek aur "print any" problem).

Interview follow-ups:

- **Agar hume sabse zyaada blocks chahiye?** Tab length 1 ka har block chalta hai, to jawab hamesha `n` hai. Padho ki statement sabse kam maangta hai ya sabse zyaada.
- **Agar har block me zyaada se zyaada `L` codes bhi hon?** Greedy phir bhi kaam karta hai: block tab band karo jab agla code repeat ho **ya** block me pehle se `L` codes hon. "Kabhi peeche nahi" proof bina badle chalta hai.
- **Agar codes 10^9 tak hon?** Tab wo index nahi ban sakte. Ya to pehle unhe compress karo (alag codes sort karo aur har code ko uske rank se badlo), ya har block ke liye hash set use karo, naya bana kar ya block ke size ke kharche par saaf karke.

**Revision card:** pairwise distinct matlab har joda alag, sirf padosi nahi. Greedy: khula block tab tak badhao jab tak agla code repeat na ho, phir kaato; ye kisi bhi doosre split se kabhi peeche nahi, isliye optimal hai. Seen-array isliye chalta hai kyunki `a_i ≤ n`. Har cut par sirf block ke apne codes saaf karo, taaki saare resets O(`n`) lein; har block par poora clear `n` guna array size leta hai.

**Har block ko jitna ho sake badhne do, aur jab wo band ho, sirf wahi codes saaf karo jo usne use kiye.**
