## Samasya

**`n` lamp board codes `a[1..n]` diye hain, har ek `2^30` se neeche. Saari jodiyon `i < j` me sabse chhota `a[i] ^ a[j]` print karo. Bulb `b` palatne ka kharcha `2^b` paise hai, to `a[i] ^ a[j]` 2 boards ko ek jaisa banane ka kharcha hai.**

```
Input:
7
13 6 25 9 30 3 20

Output:
4
```

Sabse sasti jodi codes 9 aur 13 wale boards hain. Binary me ye `01001` aur `01101` hain: ye sirf bit 2 me alag hain, to electrician 1 bulb palat-ta hai, aur kharcha `2^2 = 4` paise hai. Koi aur jodi itni sasti nahi.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karo ki ek jodi ke kharche ka matlab kya hai, kyunki baaki sab isi se tay hota hai.

**`a[i] ^ a[j]` kya ginta hai?** XOR har us bit me 1 rakhta hai jahan 2 codes alag hain, aur jahan milte hain wahan 0. XOR ke bit `b` me 1 ka matlab "bulb `b` palatna padega", aur wo value me `2^b` jodta hai. To 2 codes ka XOR theek un bulbs ke `2^b` ka jod hai jo alag hain. Kahani me yahi kharcha hai.

**Kaunsa bulb sabse zyada maayne rakhta hai?** Sabse ooncha jo alag hai. Akela bit `b` `2^b` ka hai, aur uske neeche ke saare bits mila kar zyada se zyada `2^0 + 2^1 + ... + 2^(b - 1) = 2^b - 1` ke hain, jo kam hai. To:

- **Niyam 1:** jis XOR ka sabse ooncha 1 bit `b` hai, wo `2^b` aur `2^(b + 1) - 1` ke beech hai.
- **Niyam 2:** 2 XOR values ki tulna ke liye pehle unke sabse oonche 1 bits milao. Jiska sabse ooncha bit neeche hai wo chhota hai, neeche ke bits kuch bhi kahein.

Niyam 2 hi poori problem ka saar hai. 2 boards ki jodi tab sasti hai jab wo saare oonche bulbs par milte hain aur sirf neeche alag hain.

> **Note:** Interview me jaldi poochho: "Kya 2 codes barabar ho sakte hain, aur jodi 2 positions hai ya 2 alag values?" Yahan codes repeat ho sakte hain, aur jodi 2 alag boards `i < j` hai. To ek hi code wale 2 boards asli jodi hain, aur unka kharcha 0 hai. Ye 1 jawab badal deta hai ki code ko kya karna hai.

Hal ka dhaancha, hal jaane se pehle:

```
read n and a[1..n] -> find the cheapest pair, faster than trying all pairs -> print 1 number
```

Beech ka kadam abhi nahi pata, par input, output pata hai, aur ye bhi ki "saari jodiyan" bahut dheema hoga.

### Input ke sawaal

- Kitne boards? **2 se 2 · 10^5 tak.** To kam se kam 1 jodi hamesha hai.
- Code kitna bada? **0 se 2^30 - 1 tak, yaani 1073741823.** 30 bits, bit 0 se 29.
- Kya code 0 ho sakta hai? **Haan:** ek board jiske saare bulb bujhe hain.
- Kya codes repeat ho sakte hain? **Haan.** Yahi wo case hai jahan jawab 0 hai.
- Kya codes sorted hain? **Nahi.** Kisi bhi kram me aate hain.

### Output ke sawaal

- Kitne numbers? **Theek 1.**
- Kitna bada ho sakta hai? **Zyada se zyada 2^30 - 1,** jab sirf 2 boards `0` aur `1073741823` hon. Ye 32-bit `int` me aata hai, jo `2147483647` tak rakhta hai. Yahan 64-bit type nahi chahiye, kyunki XOR me kabhi bhi inputs ke sabse oonche bit se ooncha bit nahi aata.
- Kya ye 0 ho sakta hai? **Haan,** theek tab jab 2 boards ka code ek ho.
- Kya batana hai kaunsi jodi? **Nahi,** sirf kharcha. Kai jodiyan barabar hon to bhi output wahi hai.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Pehle kuch examples haath se karte hain.

**Example 1:** Sample 1, `13 6 25 9 30 3 20` → `4`.

**Kyun ye example?** Isme random kram me 7 codes hain, aur sabse achhi jodi (9 aur 13) input me agal-bagal nahi hai. Isme paas ke numbers ki ek jodi bhi hai, 3 aur 6, jo sabse achhi jodi nahi. Ye itna chhota hai ki dimaag me aa jaaye.

**Example 2:** `7 8 10` → `2`.

**Kyun ye example?** Ye jaal apne sabse saaf roop me hai. 7 aur 8 sirf 1 door hain, par `7 = 0111` aur `8 = 1000` neeche ke saare 4 bits me alag hain, to `7 ^ 8 = 15`. 8 aur 10 2 door hain, phir bhi `8 = 1000` aur `10 = 1010` sirf bit 1 me alag hain: `8 ^ 10 = 2`. Paas ke numbers hamesha saste nahi.

**Example 3:** `17 5 17 40` → `0`.

**Kyun ye example?** Isme ek code repeat hai. Jo 2 boards pehle se milte hain unka kharcha 0 hai, aur 0 ko koi nahi hara sakta. Jo hal repeats phenk deta hai wo is jodi ko chook jaata hai.

**Example 4:** `0 1073741823` → `1073741823`.

**Kyun ye example?** Ye wo kinaara hai jahan `n = 2`, sirf 1 jodi hai, aur kharcha sabse bada mumkin hai: 2 boards saare 30 bulbs me alag hain. Ye check karta hai ki "ab tak sabse achha" ki shuruaati value kaafi badi ho aur kuch overflow na ho.

Chalo index 0 se shuru karke Example 1 seedhe tareeke se hal karte hain, har jodi try karke. Codes ko 0-based likhte hain: `a[0..6] = 13 6 25 9 30 3 20`.

- `a[0] ^ a[1] = 13 ^ 6 = 1101 ^ 0110 = 1011 = 11`. Ab tak sabse achha: 11.
- `a[0] ^ a[2] = 13 ^ 25 = 01101 ^ 11001 = 10100 = 20`. Abhi bhi 11.
- `a[0] ^ a[3] = 13 ^ 9 = 1101 ^ 1001 = 0100 = 4`. Ab tak sabse achha: 4.
- `a[0] ^ a[4] = 13 ^ 30 = 19`, `a[0] ^ a[5] = 13 ^ 3 = 14`, `a[0] ^ a[6] = 13 ^ 20 = 25`. Abhi bhi 4.
- `a[1] = 6` se: `6 ^ 25 = 31`, `6 ^ 9 = 15`, `6 ^ 30 = 24`, `6 ^ 3 = 5`, `6 ^ 20 = 18`. Abhi bhi 4.
- `a[2] = 25` se: `25 ^ 9 = 16`, `25 ^ 30 = 7`, `25 ^ 3 = 26`, `25 ^ 20 = 13`. Abhi bhi 4.
- `a[3] = 9` se: `9 ^ 30 = 23`, `9 ^ 3 = 10`, `9 ^ 20 = 29`. Abhi bhi 4.
- Aakhri 3 jodiyan: `30 ^ 3 = 29`, `30 ^ 20 = 10`, `3 ^ 20 = 23`. Jawab 4 hai.

7 boards ke liye ye 21 jodiyan hain, `7 · 6 / 2`. Ye chalta hai, aur yahi hamara brute force hai.

Observations:

- **Jawab sabse oonche alag bulb se tay hota hai.** 9 aur 13 bits 4, 3, 1 aur 0 par milte hain, aur sirf bit 2 me alag hain. Har doosri jodi bit 3 ya usse oonche kahin alag hai, ya zyada bits me.
- **Barabar codes turant 0 dete hain.** Koi jodi 0 ko nahi hara sakti.
- **Jawab kam se kam 0 aur zyada se zyada `2^30 - 1` hai.** To "ab tak sabse achha" `2^30 - 1` se shuru ho sakta hai.
- **Hume saari jodiyon se behtar kuch chahiye.** 2 · 10^5 boards ke saath lagbhag 2 · 10^10 jodiyan hain.

**Pehle ek galat raasta.** "Sasti jodi" sunne me "milte-julte codes" jaisa lagta hai, aur "milte-julte" sunne me "paas ke numbers" jaisa. To ek seedha plan hai: sort karo, sabse chhote fark wale 2 padosi dhoondho, aur unka XOR print karo. Example 2 par sabse chhota fark `8 - 7 = 1` hai, aur plan `7 ^ 8 = 15` print karta hai. **Lekin ye galat jawab hai!** Jawab `8 ^ 10 = 2` hai. Example 1 par yahi plan 3 aur 6 chunta hai (fark 3) aur 5 print karta hai, jabki jawab 4 hai. Paas ke numbers 2 ki ek power ke 2 taraf baith sakte hain, jaise 7 aur 8, ya `2^29 - 1` aur `2^29`, jo 1 door hain aur saare 30 bits me alag hain. **Seekh: fark ka size aur XOR ka size alag cheezein hain. XOR sabse oonche alag bit ki parwaah karta hai, doori ki nahi.**

Phir bhi ek sachcha rishta hai, aur wo jaanne laayak hai: saare non-negative `x` aur `y` ke liye `x ^ y ≥ |x - y|`. XOR bina udhaar ka subtraction hai, aur udhaar sirf number ko chhota hi kar sakta hai. To chhota XOR chhota fark zaroor deta hai, par chhota fark chhota XOR nahi deta.

**Ek doosra galat raasta.** Koi andaaza lagata hai "sabse achhi jodi agal-bagal hai" aur sirf input ke kram me padosi check karta hai: `13 ^ 6`, `6 ^ 25`, aur aage. Example 1 par wo XOR 11, 31, 16, 23, 29, 23 hain, aur plan 11 print karta hai. **Lekin ye galat jawab hai!** 9 aur 13 input me 3 jagah door hain. **Seekh: "agal-bagal" ka matlab tabhi hai jab codes ko aise kram me rakhein jo sawaal se mel khaaye. Input jis kram me aata hai usme koi jaankari nahi.**

### Brute force

Har jodi try karo:

```
best = 2^30 - 1
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        best = min(best, a[i] ^ a[j])
print best
```

Ye saaf taur par sahi hai: ye har jodi `i < j` ko theek ek baar dekhta hai. Ye repeats bhi sambhalta hai, kyunki 2 barabar codes 0 dete hain aur 0 jeet-ta hai.

Ye kitna dheema hai? `n(n - 1)/2` jodiyan hain. `n = 2 · 10^5` ke liye ye lagbhag `2 · 10^10` XOR aur tulna hain. 10^9 simple steps per second par bhi ye 20 second hain, 1 second ki limit ke saamne. Hamare tests me C++ version 1.2 · 10^5 boards par lagbhag 5 second aur 2 · 10^5 boards par lagbhag 14 second leta hai. Chhote tests ke liye ye achha checker hai.

Barbaadi kahan hai? Zyaadatar jodiyan bekaar hain. Example 1 me 13 aur 30 pehle hi bit 4 me alag hain, to unka XOR kam se kam 16 hai, jabki 9 aur 13 jaisi jodi bit 2 ke upar ke saare bits par milti hai. Agar hum sirf wo jodiyan dekhein jo zyada se zyada oonche bits par milti hain, to lagbhag sab kuch chhoot jaayega.

### Optimal

**Idea: codes sort karo.** Sort karne se jo codes apne oonche bits share karte hain wo agal-bagal aa jaate hain. Codes ko dictionary ke shabdon ki tarah socho: jin shabdon ki shuruaat lambi milti hai wo saath baithte hain. Binary me, har code ko 30 digits me likhkar, "shuruaat" oonche bits hain, aur sorted kram dictionary ka kram hai.

**Mukhya daava.** Sorted kram me koi bhi 3 codes lo, `x ≤ y ≤ z`. Tab

```
x ^ z ≥ min(x ^ y, y ^ z)
```

Shabdon me: bahar wali jodi kabhi dono andar wali jodiyon se sasti nahi hoti.

**Proof, sabse oonche alag bit se.** Agar `x = z`, to `x = y = z` aur saare 3 XOR 0 hain, to daava sach hai. Warna `b` wo sabse ooncha bit lo jahan `x` aur `z` alag hain. Kyunki `x < z`, bit `b` `x` me 0 aur `z` me 1 hai, aur bit `b` ke upar dono milte hain. Us saajhe upari hisse ko `P` kaho.

- **`y` bhi `P` se shuru hota hai.** Jo saare numbers `P` se shuru hote hain aur phir bit `b` par 0 rakhte hain wo lagaataar numbers ka 1 block banate hain, aur jo `P` ke baad 1 rakhte hain wo agla block. `x` pehle block me hai aur `z` doosre me, aur `y` unke beech hai, to `y` bhi in 2 blocks me se kisi ek me hai. To `y` bit `b` ke upar har bit par dono se milta hai.
- **Case 1: `y` ka bit `b` 0 hai.** Tab `x` aur `y` bit `b` aur uske upar sab par milte hain. Wo sirf bit `b` ke neeche alag ho sakte hain, to `x ^ y ≤ 2^b - 1 < 2^b ≤ x ^ z`.
- **Case 2: `y` ka bit `b` 1 hai.** Tab `y` aur `z` bit `b` aur upar milte hain, aur wahi tark deta hai `y ^ z < 2^b ≤ x ^ z`.

Dono tarah ek andar wali jodi `x ^ z` se strictly sasti hai, jo daave se bhi mazboot hai.

**Chalo proof ko Example 1 ke asli codes par check karte hain.** `x = 6`, `y = 9`, `z = 13` lo, 5 bits me `00110`, `01001`, `01101`. Sabse ooncha bit jahan 6 aur 13 alag hain wo bit 3 hai: 6 me wahan 0 hai aur 13 me 1. Bit 3 ke upar dono me `0` hai. Beech wala code 9 bhi `0` se shuru hota hai, jaisa proof kehta hai, aur uska bit 3 1 hai, to hum Case 2 me hain: `9 ^ 13 = 4`, jo `2^3 = 8` se neeche hai, jabki `6 ^ 13 = 11` kam se kam 8 hai. Ab `x = 3`, `y = 6`, `z = 9` lo, yaani `00011`, `00110`, `01001`. Jahan 3 aur 9 alag hain wo sabse ooncha bit phir se bit 3 hai, aur is baar beech wale code 6 me wahan 0 hai: Case 1, aur `3 ^ 6 = 5` 8 se neeche hai, jabki `3 ^ 9 = 10` nahi. Dono cases me bahar wali jodi ek padosi jodi se haarti hai, usi bit se jisko proof dikhata hai.

**Daave se jawab tak.** Codes ko `s[0] ≤ s[1] ≤ ... ≤ s[n - 1]` me sort karo. Ek sabse sasti jodi `s[i]`, `s[j]` lo, `i < j` ke saath. Agar `j = i + 1`, to wo padosi hain. Agar nahi, to unke beech koi bhi `k` chuno. Daave se `s[i] ^ s[k]` ya `s[k] ^ s[j]` zyada se zyada `s[i] ^ s[j]` hai, to wo jodi bhi sabse sasti jodi hai, aur uski 2 positions aur paas hain. Dohraao, aur har baar fark ghatta hai jab tak 1 na ho jaaye. To **koi na koi sabse sasti jodi sorted padosiyon ki jodi hai**, aur jawab hai

```
answer = min over i = 1 .. n - 1 of s[i - 1] ^ s[i]
```

`n(n - 1)/2` ki jagah sirf `n - 1` jodiyan check karni hain.

**Repeats ko alag dekhbhaal nahi chahiye.** Sort ke baad barabar codes agal-bagal aate hain, aur unka XOR 0 hai. To formula 0 khud dhoondh leta hai.

Chalo Example 1 chalaate hain. Sorted codes 3, 6, 9, 13, 20, 25, 30 hain. 5 bits me:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| s[i] | 3 | 6 | 9 | 13 | 20 | 25 | 30 |
| binary | 00011 | 00110 | 01001 | 01101 | 10100 | 11001 | 11110 |
| s[i - 1] ^ s[i] | - | 5 | 15 | 4 | 25 | 13 | 7 |

Sabse chhota padosi XOR 4 hai, 9 aur 13 se. Binary column dekho: 9 aur 13 upari hissa `01` share karte hain aur phir bit 2 unhe alag karta hai. Jodi 6 aur 9 value me paas hai par bit 3 par hi alag ho jaati hai, to uska kharcha 15 hai.

Aur Example 2, sorted `7 8 10`: padosi dete hain `7 ^ 8 = 15` aur `8 ^ 10 = 2`, to jawab 2 hai. Bahar wali jodi `7 ^ 10 = 13` hai. Daava kehta hai ye dono padosiyon ko nahi hara sakti, aur sach me `13 > 2`.

Example 3, sorted `5 17 17 40`: padosi dete hain `5 ^ 17 = 20`, `17 ^ 17 = 0`, `17 ^ 40 = 57`. Jawab 0 hai, bina kisi extra code ke mila.

> **Note:** Daava 3 sorted codes ki bahar wali jodi ke baare me hai. Ye nahi kehta ki padosi XOR sorted hain ya aam taur par chhote hain. Example 1 me padosi XOR 5, 15, 4, 25, 13, 7 chalte hain, upar-neeche. Hume phir bhi saare `n - 1` ka minimum chahiye.

**C++.**

```cpp
sort(a.begin(), a.end());
int best = (1 << 30) - 1;
for (int i = 1; i < n; i++) {
    int x = a[i - 1] ^ a[i];
    best = min(best, x);
}
cout << best << '\n';
```

`best` `2^30 - 1` se shuru hota hai, sabse bada XOR jo 2 codes ka ho sakta hai, to pehli padosi jodi hamesha use badalti hai ya barabar aati hai. `int` kaafi hai, kyunki har code aur har XOR `2^30` se neeche rehta hai.

**Java.**

```java
Arrays.sort(a);
int best = (1 << 30) - 1;
for (int i = 1; i < n; i++) {
    int x = a[i - 1] ^ a[i];
    best = Math.min(best, x);
}
System.out.println(best);
```

`int[]` par `Arrays.sort` numbers ko wahin O(n log n) me sort karta hai. Primitive arrays ke liye ye dual-pivot quicksort hai; hamare tests par ye tez hai, aur ise `Integer` me boxing nahi chahiye.

**Ye sahi kyun hai, 1 paragraph me?** Code jo bhi jodi check karta hai wo boards ki asli jodi hai, to print hui value ek asli kharcha hai, aur wo kam se kam sachcha jawab hai. Aur daave se sorted padosiyon me ek sabse sasti jodi hai, jise code check karta hai, to print hui value zyada se zyada sachcha jawab hai. Dono milkar barabari dete hain.

**Complexity ke dabbe.** Brute force O(n^2) hai. Behtar kya ho sakta hai? Hash map ke saath ek pass madad nahi karta, kyunki "sabse chhota XOR" 1 exact value ka lookup nahi. O(n log n) sorting deta hai, aur sorting hi saste jodon ko padosi banati hai. Sort ke baad scan O(n) hai. Bits ka binary trie bhi O(30 · n) deta, par yahan uski zaroorat nahi: sort aasan hai aur kaafi tez hai.

## Code likho

Agar daava saaf hai, to padhne ke baad code 4 lines ka hai. Pehle sanity checks:

- Kya scan se pehle array sort hua?
- Kya scan `i = 1` se shuru hota hai aur `a[i - 1]` ko `a[i]` se milata hai, taaki kabhi ant se aage na padhe?
- Kya `best` `2^30 - 1` se (ya pehle padosi XOR se) shuru hota hai, 0 se nahi?
- Kya repeats rakhe gaye? Koi set nahi, koi "barabar values chhodo" nahi.
- Doosre operators ke saath `^` parentheses me hai? C++, Java aur JavaScript me `^` `==`, `<` aur `+` se kamzor bandhta hai, to `a[i - 1] ^ a[i] < best` ka matlab `a[i - 1] ^ (a[i] < best)` hai. Pehle XOR ko ek variable me rakho, jaisa code karta hai.

**Input ke size ke baare me.** Sabse bade tests me 2 · 10^5 tak codes hain, 900 KB input ke kareeb. C++ `ios::sync_with_stdio(false)` aur `cin.tie(nullptr)` use karta hai, aur Java chhoti `In` class ek `BufferedReader` ke saath, hamesha ki tarah. Output 1 number hai, to print karna koi masla nahi.

**Brute force ke saamne test karo.** Proof achha hai, stress test doosra gawaah hai. Ek chhota script likho jo `n` 8 tak aur codes 31 tak ke random inputs banaye, har ek par tez hal aur saari-jodiyon wala brute force chalaye, aur pehle fark par ruk jaaye. Chhote codes bahut repeats aur 2 ki power ke 2 taraf bahut jodiyan dete hain, jo theek wahi cases hain jo galat ideas ko todte hain. "Paas ke numbers" wala plan kuch hi koshishon me fail hota hai, aur "input ke kram me padosi" bhi. Sorted scan kabhi fail nahi hota, jaisa proof ne vaada kiya tha.

[[code-tabs]]

5 references ek hi program hain: padho, sort karo, padosi scan karo, print karo. Python version parse kiye integers par `sorted` use karta hai. C version `qsort` ek comparator ke saath use karta hai jo `(x > y) - (x < y)` lautaata hai, jo badi values par `x - y` ke overflow se bachata hai. JavaScript me `^` 32-bit integers par chalta hai, jo `2^30` se neeche ke codes ke liye exact hai. Wahan sorting me dhyaan do: saade array ka bina comparator wala `sort()` text ki tarah sort karta hai, to `[10, 9]` `[10, 9]` hi rehta hai. Reference codes ko `Int32Array` me rakhta hai, jiska `sort()` numbers milata hai.

## Jaancho aur seekho

Chalo code ko Sample 1 par chalaate hain. Hum sorted array aur har padosi jodi dekhte hain, ab tak ke sabse chhote XOR ke saath.

[[visual:twin-boards-dry-run]]

Sort ke baad padosi XOR 5, 15, 4, 25, 13, 7 hain, aur ab tak ka sabse chhota 5, 5, 4, 4, 4, 4 chalta hai. Code 4 print karta hai.

**Time complexity:** sort ke liye O(n log n) aur scan ke liye O(n), to kul O(n log n). `n = 2 · 10^5` ke liye sort me lagbhag `3.5 · 10^6` tulna hain, brute force ki lagbhag `2 · 10^10` jodiyon ke saamne.

**Space complexity:** codes ke array ke liye O(n). Scan ko khud sirf `best` aur `x` chahiye.

Dilchasp observations:

- **Sabse ooncha alag bit XOR tay karta hai.** Bit `b` neeche ke saare bits se mila kar bhaari hai. Bahut si bit problems isi 1 baat par tiki hain.
- **Sorted kram bits par dictionary kram hai.** Lamba saajha upari hissa wale codes padosi hain, isliye sorting saste jodon ko ikattha karti hai.
- **Bahar wali jodi kabhi nahi jeet-ti.** `x ≤ y ≤ z` ke liye `x ^ z` kabhi `x ^ y` aur `y ^ z` dono se chhota nahi. "Beech wala kam se kam utna achha" wala ye pattern sabse chhote fark, sabse chhote `|x - y|`, me bhi dikhta hai, jo isi idea ka khaas case hai.
- **`x ^ y ≥ |x - y|`.** Chhota XOR paas ke numbers zaroor deta hai, par paas ke numbers chhota XOR nahi dete (7 aur 8).
- **Sabse bade XOR ki jodi alag problem hai.** Padosi wali trick sabse bade XOR ke liye kaam nahi karti: wahan aap chahte ho ki 2 codes jitna ho sake ooncha alag hon, aur uska standard auzaar binary trie hai, jo baad ke stage me aata hai.

Humne kaise test kiya:

- Brute force, saari jodiyan try karke, ne har chhota test check kiya.
- Samples aur ek khaas jaal wala test "paas ke numbers = sabse sasti jodi" pakadte hain: us test me 1 door wali har jodi ka XOR kam se kam 7 hai, aur 2 door wali 1 jodi ka XOR 2.
- 2 ki power ke 2 taraf baithe codes, jaise `1023 1024` aur `2^29 - 1`, `2^29`, kinaare par wahi jaal check karte hain.
- Wo tests jahan sabse achhi jodi input me door hai "input ke kram me padosi" pakadte hain.
- Doosre codes ke beech repeat codes wale tests "pehle repeats hatao" pakadte hain.
- `n = 2` wale tests, saare codes barabar, saare codes 0, aur jodi `0` aur `2^30 - 1` sabse chhote inputs aur sabse bada jawab check karte hain.
- 1.2 · 10^5 alag codes aur 2 · 10^5 chhote codes O(n^2) pair loop pakadte hain.

Aam galtiyan:

- Sabse chhote fark wali jodi lena aur uska XOR print karna.
- Sort bhool jaana, ya JavaScript array ko text ki tarah sort karna.
- Repeat codes hata dena, to 2 barabar boards kabhi jodi nahi bante.
- `best` ko 0 se shuru karna, to wo kabhi nahi badalta.
- `a[i - 1] ^ a[i] < best` bina parentheses ke likhna.

Is chapter ki judi problems: `xor-pair-sum-total` (saari jodiyon par `a[i] ^ a[j]` ka jod, bit-ba-bit gina hua), `best-and-of-k-picks` (AND ke liye oonche bit se greedy) aur `stretches-with-even-xor-bits` (count map ke saath XOR ki prefix parity).

Interview follow-ups:

- **Agar jodi bhi print karni ho?** Us padosi jodi ka index rakho jisne `best` set kiya. (code, asli position) ke jode sort karo taaki positions sort ke baad bhi bachein.
- **Agar minimum tak pahunchne wali jodiyan ginni hon?** Agar minimum 0 hai, to barabar codes ke har group ke size `c` ke liye `c(c - 1)/2` jodiyan gino, 64 bits me. Agar 0 nahi, to saare codes alag hain; XOR `m` wale koi bhi 2 codes pehli baar `m` ke sabse oonche bit par alag hote hain, aur wahi blocks wala tark dikhata hai ki aisi jodi phir se agal-bagal hai, to `m` ke barabar padosi jodiyan gino.
- **Agar boards ek baar me 1 aayein, aur har naye board ke baad abhi ka jawab print karna ho?** Codes ko ek balanced search tree (`std::set` / `TreeSet`) me rakho. Naya code sirf apne pichhle aur agle ke saath nayi padosi jodiyan banata hai, to har update O(log n) ka hai.
- **Agar codes 64-bit hon?** Proof ne kabhi width use nahi ki, to wahi sort aur scan `long long` / `long` ke saath chalte hain. Java me, agar top bit set ho sakta hai, to unsigned ki tarah tulna karo.
- **Ek jodi ke sabse bade XOR ka kya?** Tab sorted padosi bekaar hain, jaisa `2^29` ke paas 0 aur 1 dikhate hain. Binary trie ise O(30 · n) me hal karta hai, baad ke stage ka topic.

**Revision card:** sort karo; jawab = sabse chhota `a[i - 1] ^ a[i]`; proof us sabse oonche bit se jahan bahar wali jodi alag hai; repeats muft me 0 dete hain; `int` kaafi hai; O(n log n).

**Jab jodi wali problem sabse oonche alag bit se chalti ho, pehle sort karo: sabse lamba upari hissa share karne wale codes padosi ban jaate hain, aur sirf padosiyon ko check karna padta hai.**
