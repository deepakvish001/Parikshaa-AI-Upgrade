## Samasya

**`n` tiffins ek ek karke aate hain, weights `w[1..n]` ke saath. Wo pehla pal dhoondho jab tiffins ka ek pair milkar theek `T` ka ho: pair `i < j` jisme `w[i] + w[j] = T` aur `j` sabse chhota ho, aur us `j` ke liye sabse chhota `i`. `i j` print karo (1-based), ya `-1` agar koi pair nahi hai.**

```
Input:
7 12
4 7 2 9 5 3 6

Output:
2 5
```

Tiffins is order me aate hain: 4, 7, 2, 9, 5, 3, 6. Jab 5th tiffin (weight 5) aata hai, wo 2nd tiffin (weight 7) ke saath fit hota hai: `7 + 5 = 12`. Isse pehle koi pal pair nahi deta: 4, 7, 2 aur 9 kisi bhi pair me 12 nahi bante. To hum `2 5` print karte hain. Baad me ek aur pair hai, positions 4 aur 6 par `9 + 3`, par wo position 6 par jaakar poora hota hai, jo baad me hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karo ki statement kaunsa pair maang raha hai, kyunki pair bahut saare ho sakte hain.

Kahaani: ek dabbawala crates pack karta hai jo **theek `T` gram** ke hone chahiye, aur **theek 2 tiffins** se bante hain. Tiffins uske counter par ek ek karke pahunchte hain. Jis pal naya aaya tiffin kisi pehle se wait kar rahe tiffin ke saath pair poora karta hai, wo us pair ko pack kar deta hai. To:

- **Pair pehle uske doosre tiffin se tay hota hai.** Sab pairs me se hume wo chahiye jiska baad wala tiffin `j` sabse pehle aata hai. Yahi "sabse chhota `j`" hai.
- **Phir pehle tiffin se.** Agar naya tiffin kai wait kar rahe tiffins ke saath fit hota hai (sabka weight same `T - w[j]` hai), to wo use leta hai jo sabse der se wait kar raha hai: sabse chhota `i`.
- **Ek tiffin khud ke saath pair nahi bana sakta.** `i < j` strict hai. Weight `T / 2` wale tiffin ko weight `T / 2` ka ek doosra tiffin chahiye.
- **Positions 1-based hain** aur hum pehle `i` print karte hain, phir `j`.
- **Agar koi pair nahi hai, to `-1` print karo.**

Order ka niyam phir se padho, kyunki yahi samasya ka dil hai. "Sabse chhota `j`, phir sabse chhota `i`" **wahi nahi hai** jo "sabse chhota `i`, phir sabse chhota `j`" hai. Sample 3 me, `1 4 4 6 9 4` aur `T = 10` ke saath, positions 1 aur 5 wale pair (`1 + 9`) ka `i` sabse chhota hai, par positions 2 aur 4 wala pair (`4 + 6`) pehle poora hota hai, position 4 par. Jawab `2 4` hai.

Hal ka dhaancha, hal jaanne se pehle:

```
for each tiffin j in arrival order:
    is there a waiting tiffin of weight T - w[j]?  -> yes: print its first position and j, stop
    otherwise: j starts waiting too
print -1
```

> **Note:** Jab samasya "pehla pair" ya "sabse jaldi pair" kahe, to poochho: kis sire se sabse jaldi? Loop likhne se pehle tie ka niyam apne shabdon me "sabse chhota j, phir sabse chhota i" likho. Loop ka order usi se nikalta hai.

### Input ke baare me sawaal

- Kitne tiffins? **1 se 2 · 10^5 tak.** 1 tiffin ke saath koi pair hi nahi hai.
- Ek tiffin kitna bhaari? **1 se 10^9 gram tak.** Zero nahi, negative nahi.
- `T` kitna bada? **2 se 2 · 10^9 tak.** Ye 32-bit `int` me fit hota hai (seema lagbhag 2.147 · 10^9 hai), par bas kinare par. Phir bhi hum `T` aur `T - w[j]` ke liye 64-bit lete hain, kyunki isme kuch kharcha nahi aur shak khatam ho jaata hai.
- Kya weights repeat ho sakte hain? **Haan, kai baar.** Isi se tay hota hai ki har weight ke liye hum kya store karte hain.

### Output ke baare me sawaal

- Kya jawab hamesha hai? **Nahi.** Tab hum `-1` print karte hain.
- Kya 2 alag jawab dono sahi ho sakte hain? **Nahi.** Niyam "sabse chhota `j`, phir sabse chhota `i`" theek 1 pair chunta hai.
- Kya `i` aur `j` barabar ho sakte hain? **Kabhi nahi.** 2 tiffins alag hone chahiye.

Chhote sawaal, par har ek ne code badla: repeats batate hain ki **pehli** position store karo, "khud se pair nahi" batata hai ki **store se pehle dekho**, aur order ka niyam batata hai ki `j` par scan karo.

Ab task samajh aa gaya. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch cases haath se karte hain.

**Example 1:** `T = 12`, weights `4 7 2 9 5 3 6` → `2 5`.

**Kyun ye example?** Isme 2 pairs hain, `(2, 5)` aur `(4, 6)`, aur jawab wo hai jo pehle poora hota hai. Ye pattern dekhne ke liye kaafi lamba hai aur dimaag me rakhne ke liye kaafi chhota.

**Example 2:** `T = 10`, weights `5 2 7` → `-1`.

**Kyun ye example?** Isme weight 5 ka tiffin hai, 10 ka theek aadha. Wo **doosre** 5 ke saath pair banata, par aisa koi hai hi nahi. Jo program tiffin ko khud ke saath pair banane deta hai wo yahan `1 1` print karta hai. Sahi jawab `-1` hai.

**Example 3:** `T = 10`, weights `1 4 4 6 9 4` → `2 4`.

**Kyun ye example?** Ye dono tie niyam jaanchta hai. Sabse chhote `i` wala pair `(1, 5)` hai, par `(2, 4)` pehle poora hota hai. Aur position 4 par weight 6 **do** wait kar rahe 4s ke saath fit hota hai, positions 2 aur 3 par: niyam kehta hai pehla wala, 2.

Example 1 par index 0 se shuru karte hain aur aane ke order me har pair jaanchte hain. Jab tiffin `j` aata hai, use har pehle wale tiffin se milao:

- `j = 2` (weight 7): 4 ke saath → 11. Nahi.
- `j = 3` (weight 2): 4 ke saath → 6, 7 ke saath → 9. Nahi.
- `j = 4` (weight 9): 4 ke saath → 13, 7 ke saath → 16, 2 ke saath → 11. Nahi.
- `j = 5` (weight 5): 4 ke saath → 9, 7 ke saath → **12**. Haan: `2 5` print karo.

Yahi shabdon me brute force hai: har `j` ke liye, har `i < j` ko baayein se aazmao, aur pehli hit par ruk jao. Kyunki bahari loop me `j` badhta hai aur andar ke loop me `i`, pehli hit theek "sabse chhota `j`, phir sabse chhota `i`" hai.

Observations:

- **Fixed `j` ke liye partner ka weight fixed hai:** wo `T - w[j]` hi hona chahiye. Ab hum "koi pair" nahi dhoondh rahe, bas pehle wale tiffins me ek jaana-pehchaana number.
- **Pehle wale tiffins weights ka ek set hain jisme hum jodte jaate hain.** Hum bas poochhte hain "kya weight `v` inme hai, aur pehli baar kahan aaya?"
- **Repeat hone wale weights ke liye sirf pehli position maayne rakhti hai,** kyunki tie niyam sabse chhota `i` maangta hai.
- **Jawab kahin bhi ho sakta hai,** aakhri tiffin par bhi, to worst case me hum saare `n` dekhte hain.

### Brute force

```
for j = 2 to n:
    for i = 1 to j - 1:
        if w[i] + w[j] == T: print i, j and stop
print -1
```

Ye saaf taur par sahi hai, aur yahi hamara `brute.py` hai. Kitna dheema hai? Jab koi pair nahi hota, ye har pair jaanchta hai: `n · (n - 1) / 2` pairs. `n = 2 · 10^5` ke liye ye lagbhag **2 · 10^10 jod** hai. C++ ko bhi 1 second ki seema se kahin zyada chahiye. Aur "koi pair nahi" kam nahi hota: agar har weight odd hai aur `T` odd hai, to koi 2 weights `T` nahi bana sakte, kyunki odd + odd even hota hai. Hamare tests theek aise cases use karte hain.

### Optimal

Pehla observation kehta hai: tiffin `j` ke liye sirf ek weight kaam aa sakta hai, `need = T - w[j]`. Brute force ka andar wala loop ek number dhoondhne ke liye saare pehle tiffins scan karta hai. Ek **hash map** "kya `need` dekha hai, aur pehli baar kahan?" ka jawab average O(1) me deta hai.

To ek map `first` rakho jo weight se uski **pehli** position batata hai. Phir tiffins ko aane ke order me process karo:

```
first = empty map
for j = 1 to n:
    need = T - w[j]
    if need is in first: print first[need], j and stop     // look ...
    if w[j] is not in first: first[w[j]] = j               // ... then store
print -1
```

Ye lesson wala **complement lookup** hai: har nayi value ke liye, value khud insert karne se **pehle** map me uska complement dekho.

Map ke saath Example 1 chalate hain. `T = 12`.

- `j = 1`, weight 4: need 8. Map khaali hai. `4 → 1` store karo.
- `j = 2`, weight 7: need 5. Nahi hai. `7 → 2` store karo.
- `j = 3`, weight 2: need 10. Nahi hai. `2 → 3` store karo.
- `j = 4`, weight 9: need 3. Nahi hai. `9 → 4` store karo.
- `j = 5`, weight 5: need 7. **2 par mila.** `2 5` print karo.

Haath wala hi jawab, har tiffin par `j - 1` jod ki jagah 1 map lookup.

Ab Example 3, jahan dono tie niyam maayne rakhte hain. `T = 10`, weights `1 4 4 6 9 4`.

- `j = 1`, weight 1: need 9, nahi hai. `1 → 1` store karo.
- `j = 2`, weight 4: need 6, nahi hai. `4 → 2` store karo.
- `j = 3`, weight 4: need 6, nahi hai. 4 pehle se map me hai, to hum use overwrite **nahi** karte: `4 → 2` rehta hai.
- `j = 4`, weight 6: need 4, **2 par mila**. `2 4` print karo.

Hum `j = 5` tak pahunche hi nahi, jahan pair `(1, 5)` poora hota. `j` par scan karke pehli hit par rukne se sabse chhota `j` muft me milta hai.

**Ye sahi kyun hai?** Jab tiffin `j` process hota hai, map me theek tiffins `1..j - 1` ke weights hote hain, har ek apni pehli position ke saath. To "`need` map me hai" tabhi sach hai jab kisi `i < j` ke liye `w[i] = T - w[j]` ho, aur `first[need]` aisa sabse chhota `i` hai. Loop `j = 1, 2, 3, ...` order me chalta hai aur partner wale pehle `j` par rukta hai, to wo `j` sabse chhota hai, aur print hua `i` uske liye sabse chhota hai. Agar loop bina hit ke khatam hota hai, to kisi `j` ka partner nahi, yaani koi pair nahi.

Ab lalchaane wale galat raaste.

Pehla hai **dekhne se pehle store karna**. "`w[j]` ko map me daalo, phir `T - w[j]` dhoondho" likhna natural lagta hai. Example 1 par ye phir bhi `2 5` print karta hai. **Lekin ye galat jawab hai!** Example 2 par, `j = 1` par weight 5 map me jaata hai, phir hum `10 - 5 = 5` dhoondhte hain aur milta hai... tiffin 1 khud. Program `1 1` print karta hai, 1 tiffin wala crate. Seekh: jab partner ki value current element jaisi ho sakti hai, to current element abhi map me nahi hona chahiye. Pehle dekho, phir store karo.

Doosra galat raasta hai **position overwrite karna**. C++ me `first[x] = j` aur Java me `map.put(x, j)` har baar weight repeat hone par purani position badal dete hain. Tab map **aakhri** position rakhta hai. Example 3 par, `j = 3` par entry `4 → 2` ban jaati hai `4 → 3`, aur `j = 4` par program `3 4` print karta hai. Crate ka weight wahi, tiffin galat. C++ me `emplace` ya `try_emplace`, Java me `putIfAbsent`, ya Python me `if not in` check use karo, taaki pehli position rahe.

> **Note:** "Repeat hone wali value ke liye kaunsi position store karun?" ka jawab har samasya me alag hai. Sabse chhote `i` ke liye pehli rakho. Sabse bade gap `j - i` ke liye bhi pehli. Sabse paas wali pichhli copy ke liye aakhri rakho. Ise tie niyam se tay karo, aadat se nahi.

Teesra galat raasta hai **`i` par scan karna**: baayein se har tiffin ke liye poochho ki kya uska partner baad me aata hai. Isse sabse chhote `i` wala pair milta hai, jo alag sawaal hai. Example 3 par ye `1 5` print karta hai. Niyam "pehle sabse chhota `j`" ka matlab hai ki bahari loop `j` par chalna chahiye, doosre tiffin par.

Sorting aur two pointers ka kya, two-pointers chapter wale? Sorting batata hai ki **koi** pair `T` banata hai ya nahi, par wo aane ka order mita deta hai, aur aane ka order hi poora sawaal hai. Tumhe asli positions saath le jaani padengi aur phir sabse chhote `j` ke liye saare pairs dhoondhne padenge, jo map se zyada kaam hai. Seekh: agar jawab asli order par tika hai, to sort karne se pehle do baar socho.

**C++: weight se uski pehli position ka map.**

```cpp
unordered_map<long long, int> first;
first.reserve(2 * n + 1);
for (int j = 1; j <= n; j++) {
    long long need = t - w[j];
    auto it = first.find(need);
    if (it != first.end()) {
        cout << it->second << " " << j << "\n";
        return 0;
    }
    first.emplace(w[j], j);
}
cout << -1 << "\n";
```

`emplace` sirf tab insert karta hai jab key nayi ho, to repeat hone wala weight apni pehli position rakhta hai. `reserve` shuru me hi saari keys ki jagah bana deta hai, taaki badhte waqt map baar baar khud ko dobara na banaye.

**Java: wahi `HashMap` aur `putIfAbsent` ke saath.**

```java
HashMap<Long, Integer> first = new HashMap<>(2 * n + 1);
for (int j = 1; j <= n; j++) {
    long need = t - w[j];
    Integer i = first.get(need);
    if (i != null) {
        System.out.println(i + " " + j);
        return;
    }
    first.putIfAbsent(w[j], j);
}
System.out.println(-1);
```

Key na ho to `get` `null` deta hai, jo `containsKey` plus `get` ki jagah 1 lookup hai. Key type `Long` hai, to `need` bhi `long` hona chahiye: `HashMap<Long, Integer>` me `Integer` key kabhi nahi milti, number same ho tab bhi.

## Code likho

Idea chhota hai, to jaanch details ki hai:

- Kya tum `w[j]` store karne se **pehle** `T - w[j]` dhoondhte ho?
- Kya repeat hone wala weight apni **pehli** position rakhta hai?
- Kya bahari loop `j` par chalta hai, aur pehli hit par rukta hai?
- Kya output 1-based positions ke saath `i j` hai, aur kuch na mile to `-1`?
- Kya `T` aur `need` 64-bit hain, aur kya map ke key types match karte hain?

[[code-tabs]]

Saare 5 programs tiffins par 1 pass karte hain, complement dhoondhte hain, aur weight tabhi store karte hain jab wo naya ho. Python `dict` use karta hai, C++ `reserve` ke saath `unordered_map`, Java `putIfAbsent` ke saath `HashMap`, aur JavaScript `Map`. C ki library me map nahi hai, to C program haath se ek chhota map banata hai: 2^19 slots ka array, linear probing ke saath, jahan khaali slot ki position 0 hai.

## Jaancho aur seekho

Example 1 par code chalao aur dekho map kaise badhta hai jab tak complement nahi milta.

[[visual:tiffin-dry-run]]

Har tiffin pehle apna partner `T - w[j]` maangta hai. Pehle 4 tiffins ko kuch nahi milta aur wo map me wait karte hain. 5th, weight 5, 7 maangta hai aur use position 2 par paata hai.

**Time complexity:** average O(n). Har tiffin 1 lookup aur zyada se zyada 1 insert karta hai, hash map me har ek average O(1). `n = 2 · 10^5` ke liye ye lagbhag 4 · 10^5 map operations hain, jabki pair na hone par brute force lagbhag 2 · 10^10 jod karta hai.

**Space complexity:** map ke liye O(n), har alag weight ki zyada se zyada 1 entry.

Dilchasp observations:

- **Fixed `j` partner ko fix kar deta hai.** "Pair dhoondho" ban jaata hai "pehle walon me 1 jaana-pehchaana number dhoondho".
- **Dekho, phir store karo.** Yahi ek order niyam self-pairs rokta hai.
- **Repeat key ke liye kya store karna hai, wo tie niyam se aata hai.** Yahan pehli position, kyunki hume sabse chhota `i` chahiye.
- **Loop ka order bhi tie niyam hai.** `j` par bahari loop jo jaldi ruk jaaye, bina kisi extra comparison ke sabse chhota `j` deta hai.
- **Sorting aane ka order kho deta,** jo khud sawaal hai.

Humne kaise test kiya:

- Brute force ne, jo pehle `j` phir `i` aazmata hai, har chhota test jaancha.
- List me jaldi aane wale akele `T / 2` ke tests "store before look" pakadte hain.
- Jin tests me partner weight `j` se pehle kai baar aata hai, wo "aakhri position rakho" pakadte hain.
- Jin tests me chhote `i` wala pair der se poora hota hai aur bade `i` wala jaldi, wo `i` par scan pakadte hain.
- Sirf odd weights aur odd `T` wale tests me koi pair nahi, to wo `-1` jaanchte hain aur brute force se lagbhag 2 · 10^10 jod karwaate hain.
- Jin tests me akela pair aakhri tiffin par khatam hota hai, wo jaanchte hain ki loop `j = n` tak pahunchta hai.

Aam galtiyan:

- Partner dhoondhne se pehle current weight store karna.
- `map[x] = j` ya `put` se stored position overwrite karna.
- Pehle `i` par loop chalana aur sabse chhote `i` wala pair print karna.
- 0-based positions print karna, ya `i j` ki jagah `j i`.
- Java me `Integer` aur `Long` keys milana, jisse lookup kabhi kuch nahi paata.

Is chapter ki related samasyaein: `matching-jersey-pairs` (pehla dhoondhne ki jagah barabar values ke saare pairs gino), `sum-divisible-pairs-count` (complement ek remainder hai, value nahi), aur `three-stall-budget-count` (wahi complement map ek loop ke andar, triples ke liye).

Interview follow-ups:

- **Agar pehla nahi, balki `T` banane wale pairs ki ginti chahiye ho?** Har weight ke liye position ki jagah count rakho, aur `w[j]` store karne se pehle `count[T - w[j]]` jodo. 64-bit total use karo.
- **Agar tie niyam "sabse chhota `i`, phir sabse chhota `j`" hota?** Tab baayein se har `i` ke liye partner weight wala pehla `j > i` chahiye: har weight ki positions ki list rakho, ya daayein se scan karke sabse paas wali agli position rakho.
- **Agar weights pehle se sorted hote aur memory tight hoti?** Two pointers O(n) time aur O(1) extra space me batate hain ki pair hai ya nahi, par "aane ke order me pehla" niyam ke liye tab asli positions chahiye.
- **Agar bahut saari queries me `T` badle?** Har query phir bhi naye map ke saath 1 pass hai, har query O(n). Bahut queries aur chhoti values ke saath map ki jagah values par count array aa sakta hai.

**Revision card:** har `j` ke liye order me, `need = T - w[j]`; agar `need` map me hai, to `first[need] j` print karo; warna `w[j] → j` sirf naya ho to store karo; aakhir me `-1`. Store se pehle dekho; pehli position rakho; O(n).

**Complement pair ki khoj ko 1 number ki khoj bana deta hai, aur "dekho" aur "store karo" ka order tay karta hai ki kaun kiske saath pair bana sakta hai.**
