## Samasya

**`n` snacks ki keematein `a[1..n]` kisi order me nahi hain, aur ek budget `X` hai. Alag menu items ke wo pairs `i < j` gino jinki keematon ka jod zyada se zyada `X` hai.**

```
Input:
6 10
7 2 5 9 3 4

Output:
8
```

10 rupees me fit hone wale pairs 2+3, 2+4, 2+5, 2+7, 3+4, 3+5, 3+7 aur 4+5 hain. Ye 8 pairs hain. Pair 3+7 theek 10 ka hai, aur wo ginta hai, kyunki niyam "zyada se zyada `X`" hai.

## Samasya samjho

Turant code par mat koodo. Pehle pakka karte hain ki hum gin kya rahe hain, kyunki ginti wali problem me "lagbhag sahi" hona bahut aasan hai.

Hum **menu items ke pairs** ginte hain, keematon ke pairs nahi aur khareedne ke order nahi. Statement ke teen shabd jawab tay karte hain:

- **`i < j`.** Ek pair ek hi baar ginta hai. Snack 1 ke saath snack 2 wahi pair hai jo snack 2 ke saath snack 1. Agar dono order gine, to jawab theek double ho jaata hai.
- **Alag items.** `i` aur `j` alag positions hain, to snack apne aap ke saath pair nahi banata. 4 keemat ka ek snack akele "4 + 4" pair nahi banata. Par 2 alag snacks jo dono 4 ke hain, ek pair banate hain.
- **Zyada se zyada `X`.** Test `a[i] + a[j] ≤ X` hai. Jo pair theek `X` ka hai wo fit hai. Kabir apna aakhri rupaya bhi kharch kar sakta hai.

Aur 1 shabd tareeka tay karta hai: keematein **sorted nahi hain**. Menu kisi bhi order me hai.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, X, a -> count pairs i < j with a[i] + a[j] <= X -> print the count
```

Poora contract yahi hai. Hum pairs print nahi karte, sirf unki ginti. Ye zaroori hai: pairs ki ginti bahut badi ho sakti hai, par hume unhe kabhi list nahi karna.

> **Note:** Interview me koi loop likhne se pehle poochho "kya pair ka order maayne rakhta hai, aur kya item apne saath pair bana sakta hai?" Ye 2 jawab ginti ko 2 ke factor se ya `n` se badal dete hain, aur ginti wala hal pehle hi test par fail hone ki sabse aam wajah yahi hai.

### Input ke baare me sawaal

- Kitne snacks? **1 se 2 · 10^5 tak.** 1 snack ke saath koi pair hi nahi hai.
- Kya list sorted hai? **Nahi.** Koi bhi order.
- Kya 2 keematein barabar ho sakti hain? **Haan.** Barabar keematein bhi alag items hain.
- Ek keemat kitni badi? **1 se 10^9 tak.** Kabhi 0 nahi, kabhi negative nahi.
- Budget kitna bada? **1 se 2 · 10^9 tak.** To 2 keematon ka jod, zyada se zyada 2 · 10^9, `X` ki range se bahar nahi jaata. C++ aur Java me 2 · 10^9 abhi bhi `int` me fit hota hai (uski limit lagbhag 2.147 · 10^9 hai), par bas kinare par. Hum phir bhi 64-bit use karte hain.

### Output ke baare me sawaal

- Ginti kitni badi ho sakti hai? **`n · (n - 1) / 2` tak.** `n = 2 · 10^5` par ye 19,999,900,000 hai, lagbhag **2 · 10^10**. Ek `int` 2,147,483,647 par ruk jaata hai. To ginti C++ me `long long` aur Java me `long` honi chahiye.
- Kya hamesha jawab hai? **Haan.** Agar koi pair fit nahi hota, to jawab 0 hai. Ye ek number hai, kabhi "none" nahi.
- Kya kai output sahi ho sakte hain? **Nahi.** Ye ek ginti hai.

Chhote sawaal, par har ek code badalta hai: ginti ka type, comparison `≤`, aur niyam `i < j`.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `n = 6, X = 10`, keematein `7 2 5 9 3 4` → `8`.

**Kyun ye example?** Ye unsorted hai, isme ek pair theek `X` ka hai (3 + 7), isme aisi keemat hai jo kai doosron ke saath fit hoti hai (2) aur aisi jo kisi ke saath fit nahi hoti (9). Ye itna chhota hai ki har pair haath se check ho jaaye: 6 items se 15 pairs bante hain.

**Example 2:** `n = 5, X = 8`, keematein `4 4 4 4 4` → `10`.

**Kyun ye example?** Har keemat same hai, aur har pair theek 8 ka hai. Ye ek saath 3 galtiyan pakadta hai. `≤` ki jagah `<` se jawab 0 ho jaata hai. Agar snack apne saath pair bana sake, to jawab 15 ho jaata hai. Agar dono order gine, to 20. Sirf sahi niyam 10 deta hai.

**Example 3:** `n = 3, X = 5`, keematein `3 6 4` → `0`.

**Kyun ye example?** Koi bhi pair fit nahi hota, 2 sabse saste snacks bhi nahi. Jawab 0 phir bhi print hona chahiye.

Chalo Example 1 par index 0 se shuru karte hain aur menu ke order `7 2 5 9 3 4` me har pair check karte hain:

- `7 + 2 = 9`, fit. `7 + 5 = 12`, nahi. `7 + 9 = 16`, nahi. `7 + 3 = 10`, fit. `7 + 4 = 11`, nahi. Ye 2 hain.
- `2 + 5 = 7`, fit. `2 + 9 = 11`, nahi. `2 + 3 = 5`, fit. `2 + 4 = 6`, fit. Ye 3 aur, kul 5.
- `5 + 9 = 14`, nahi. `5 + 3 = 8`, fit. `5 + 4 = 9`, fit. Kul 7.
- `9 + 3 = 12`, nahi. `9 + 4 = 13`, nahi. Abhi bhi 7.
- `3 + 4 = 7`, fit. **Kul 8.**

Yahi shabdon me brute force hai: har `i` ke liye, uske baad ka har `j` dekho.

Observations:

- **Hume ginna hai, dhoondhna nahi.** Agar 1 achha pair dhoondhne ka tez tareeka pata bhi ho, jawab 2 · 10^10 ho sakta hai, to achhe pairs ko ek-ek karke bhi nahi dekh sakte. Hume 1 kadam me kai pairs ginne ka tareeka chahiye.
- **Menu ka order maayne nahi rakhta.** Jawab sirf keematon ke multiset par nirbhar hai. Menu ko shuffle karo, ginti wahi rahegi. To hum **sort** karne ke liye aazaad hain.
- **Sorted list me "fit" monotone hai.** Agar `a[l] + a[r] ≤ X` aur `a[k] ≤ a[r]`, to `a[l] + a[k] ≤ X` bhi. Sasta partner kabhi budget nahi todta.

Teesra observation chaabi hai. Ye "har partner check karo" ko "aakhri fit hone wala partner dhoondho" me badal deta hai.

### Brute force

Seedha tareeka har pair aazmata hai.

```
count = 0
for i = 1 to n:
    for j = i + 1 to n:
        if a[i] + a[j] <= X: count = count + 1
print count
```

Ye saaf sahi hai: `j` `i + 1` se shuru hota hai, to har pair ek baar dikhta hai, aur koi item apne saath pair nahi banata.

Ye kitna dheema hai? Ye `n · (n - 1) / 2` pairs check karta hai. `n = 2 · 10^5` par ye lagbhag **2 · 10^10 checks** hain. Computer ek second me lagbhag 10^8 se 10^9 seedhe kadam karta hai, to iske liye 10 second ya zyada chahiye, aur limit 1 second hai. Humne apne sabse bade test par naapa: C++ ka double loop 11 second se zyada leta hai. Chhote tests par ye accha checker hai, aur yahi hamara `brute.py` hai.

> **Note:** Pairs par double loop lagbhag `n = 10^4` (5 · 10^7 pairs) tak theek hai. `n = 2 · 10^5` par ye `n = 10^4` se 400 guna zyada kaam hai, kyunki cost `n^2` ke saath badhti hai. Loops likhne se pehle hamesha sabse bada `n` apne formula me daalo.

### Optimal

Pehle keematein sort karo. Example 1 ki sorted list `2 3 4 5 7 9` hai.

Ab us par 2 ungliyan rakho: `l` sabse sasti keemat par, index 0, aur `r` sabse mehengi par, index `n - 1`. `a[l] + a[r]` dekho. Sirf 2 cases hain.

**Case 1: `a[l] + a[r] ≤ X`.** Sabse sasta snack bache hue sabse mehenge ke saath fit hai. To wo dono ke beech ki har keemat ke saath bhi fit hai, kyunki wo sab `a[r]` se saste hain. To `a[l]` har index `l + 1, l + 2, ..., r` ke saath achha pair banata hai. Ye **1 kadam me `r - l` pairs** hain. Unhe jodo, aur `a[l]` ka kaam khatam: uske har sambhav partner gine ja chuke. `l` ko right le jao.

**Case 2: `a[l] + a[r] > X`.** Sabse mehenga snack bache hue sabse saste ke saath bhi fit nahi hota. Bachi hui har keemat kam se kam `a[l]` hai, to `a[r]` kisi ke saath fit nahi hota. Wo kabhi achhe pair me nahi ho sakta. Use phenk do: `r` ko left le jao.

Dono tarah, 1 item tay hota hai aur khel se bahar jaata hai. Jab `l` aur `r` milte hain, sirf 1 item bachta hai, aur 1 item koi pair nahi banata. Hum ruk jaate hain.

Chalo Example 1 ko sorted list `2 3 4 5 7 9` (index 0 se 5) aur `X = 10` par chalate hain:

- `l = 0, r = 5`: `2 + 9 = 11 > 10`. 9 kisi ke saath fit nahi. `r = 4`.
- `l = 0, r = 4`: `2 + 7 = 9 ≤ 10`. 2 fit hai 3, 4, 5 aur 7 ke saath: `r - l = 4` pairs. count = 4. `l = 1`.
- `l = 1, r = 4`: `3 + 7 = 10 ≤ 10`. Theek budget, to fit hai. 3 fit hai 4, 5 aur 7 ke saath: 3 pairs. count = 7. `l = 2`.
- `l = 2, r = 4`: `4 + 7 = 11 > 10`. 7 bache hue kisi ke saath fit nahi (2 aur 3 pehle hi tay ho chuke). `r = 3`.
- `l = 2, r = 3`: `4 + 5 = 9 ≤ 10`. 1 pair. count = 8. `l = 3`.
- `l = 3 = r`: ruko.

Hum 8 print karte hain, wahi jo saare 15 pairs ki haath wali ginti ne diya.

**Koi pair chhootta kyun nahi, aur koi do baar kyun nahi ginta?** Sorted list me har pair `(p, q)` jisme `p < q`, us pal tay hota hai jab uske 2 siron me se koi ek khel se bahar jaata hai. Maan lo `l` pehle `p` tak pahunchta hai, jab `r` abhi kisi index `≥ q` par hai. Tab Case 1 me pair un `r - l` pairs me hai jo hum jodte hain, kyunki `q` `l + 1` aur `r` ke beech hai. Agar iske bajaay `r` `q` ke paar left chala jaata hai jab `l` zyada se zyada `p` par hai, to `a[l] + a[q] > X` aur `a[l] ≤ a[p]`, to `a[p] + a[q] > X` bhi: pair fit nahi hota, aur use chhodna sahi hai. Pair sirf tab judta hai jab uska left sira Case 1 se bahar jaata hai, aur left sira sirf ek baar bahar jaata hai, to kuch do baar nahi ginta.

Ab lalchaane wale galat raaste.

Pehla hai `l <= r` tak chalte rehna aur `r - l + 1` jodna. "Sira bhi shaamil karo" swabhavik lagta hai. Example 1 par ye pehle fit par 4 ki jagah 5 jodta hai. **Lekin ye galat jawab hai!** Wo extra pairs har snack ka apne saath pair hain: `l` `l` ke saath. Example 2 par 4 keemat ke 5 snacks 10 ki jagah 15 dete hain. Seekh: `i < j` wali ginti me `l` ka partner `l + 1` se shuru hota hai, to `r` tak ke partners ki ginti `r - l` hai, aur loop tab rukta hai jab `l` aur `r` milte hain.

Doosra hai `≤` ki jagah `<`. Statement kehta hai "zyada se zyada `X`". `<` ke saath Example 1 pair 3 + 7 = 10 kho deta hai, walk 7 ko bahut jaldi phenk deta hai, aur program 8 ki jagah 7 print karta hai. Example 2 0 print karta hai. Jab budget aisi limit hai jahan tak pahunch sakte ho, comparison `≤` hona chahiye.

Teesra hai ginti ka type. `int count` ke saath code har chhota test pass karta hai. 2 · 10^5 snacks par, jahan lagbhag har pair fit hai, ginti lagbhag 2 · 10^10 tak pahunchti hai aur `int` ghoom kar galat, kabhi negative, number ban jaata hai. Java warning nahi deta; chupchaap ghoom jaata hai. Fix hai `long long` / `long`. Dhyan do ki `r - l` khud ek `int` hai aur hamesha `n` se kam hai, to use `long` me jodna safe hai.

Chautha hai sort karna bhool jaana. Unsorted menu `7 2 5 9 3 4` par two pointers aise niyam se ungliyan chalata hai jo tabhi samajh aata hai jab sasta left me ho. Ye ek number print karta hai, aksar bharose layak dikhne wala, par galat. Chapter ki seekh yahan lagti hai: two pointers ko sochne ke liye ek order chahiye.

> **Note:** "`r - l` jodo" jaisa ginti ka kadam tabhi sahi hai jab tum theek bata sako ki wo kaun se pairs hai. Ek baar likh kar dekho: yahan `l` ke saath `l + 1`, `l + 2`, ..., `r`. Agar list nahi kar paate, to formula shayad 1 se galat hai.

**C++: sort karo, phir 2 ungliyan andar ki taraf chalao.**

```cpp
sort(a.begin(), a.end());
int l = 0, r = n - 1;
long long count = 0;
while (l < r) {
    if (a[l] + a[r] <= x) {
        count += r - l;  // a[l] fits with every index l + 1 .. r
        l++;
    } else {
        r--;             // a[r] fits with nobody left
    }
}
cout << count << "\n";
```

Vector `long long` rakhta hai, to `a[l] + a[r]` 64 bits me banta hai. `int` keematon ke saath bhi ye fit hota (zyada se zyada 2 · 10^9), par kinare ke itne paas rehne ki koi wajah nahi.

**Java: wahi `long[]` par.**

```java
Arrays.sort(a);
int l = 0, r = n - 1;
long count = 0;
while (l < r) {
    if (a[l] + a[r] <= x) {
        count += r - l;  // a[l] fits with every index l + 1 .. r
        l++;
    } else {
        r--;             // a[r] fits with nobody left
    }
}
System.out.println(count);
```

Primitive array par `Arrays.sort` normal data ke liye tez hai. Hum keematein `In` reader se padhte hain, kyunki `Scanner` se 2 · 10^5 numbers dheeme hain.

## Code likho

Ye blank-file problem hai: input padhna bhi tum likhte ho. Pehle sanity checks:

- Kya tum pehli line se `n` aur `X` aur doosri se `n` keematein padhte ho?
- Kya koi pointer chalane se pehle sort karte ho?
- Kya loop `while (l < r)` hai, taaki snack kabhi apne saath pair na bane?
- Kya test `a[l] + a[r] <= X` hai, `≤` ke saath?
- Case 1 me kya `r - l` jodte ho aur `l` chalate ho, aur Case 2 me `r`?
- Kya ginti 64-bit hai?
- Kya `n = 1` 0 print karta hai? Loop chalta hi nahi, to haan.

[[code-tabs]]

Saare 5 programs keematein sort karte hain, phir wahi 2-case loop chalate hain. C++, Java aur C ginti 64 bits me rakhte hain. C `qsort` se sort karta hai, aise comparator ke saath jo `(u > v) - (u < v)` lautata hai, jo kabhi overflow nahi hota. JavaScript keematein `Float64Array` me rakhta hai, jiska `sort()` numbers compare karta hai; plain array ka `sort()` unhe text ki tarah compare karta aur 10 ko 9 se pehle rakh deta. JavaScript numbers 2^53 tak exact hain, to 2 · 10^10 ki ginti safe hai.

## Jaancho aur seekho

Chalo code ko Example 1 par chalate hain aur dekhte hain ki har kadam 1 snack tay karta hai.

[[visual:snack-pairs-dry-run]]

Sort ke baad pehle 9 phenka jaata hai. Phir 2 ek saath 4 pairs uthata hai, 3 uthata hai 3, 7 phenka jaata hai, aur 4 aakhri pair 5 ke saath uthata hai. Ginti 8 par khatam hoti hai.

**Time complexity:** O(n log n). Sorting O(n log n) hai. Loop har kadam par `l` ko right ya `r` ko left chalata hai, aur wo `n - 1` door se shuru hote hain, to ye zyada se zyada `n - 1` baar chalta hai: O(n). `n = 2 · 10^5` par ye kuch million kadam hain, brute force ke 2 · 10^10 ke saamne.

**Space complexity:** keematon ke liye O(n). Pointers aur ginti O(1) hain.

Dilchasp observations:

- **Sort karna allowed hai kyunki jawab order ko nazarandaaz karta hai.** Ginti sirf is par nirbhar hai ki kaun si keematein hain, menu par kahan khadi hain is par nahi.
- **1 comparison 1 item tay karta hai.** Case 1 me sasta sira khatam; Case 2 me mehenga sira bekaar. Isiliye loop linear hai.
- **Ginna list karna nahi hai.** `r - l` jodna kai pairs ko bina dekhe ginta hai. Jawab 2 · 10^10 ho sakta hai jabki loop sirf 2 · 10^5 baar chalta hai.
- **Statement ke 3 niyam code ki 3 details ban jaate hain.** `i < j` hai `l < r` aur `r - l`; "zyada se zyada" hai `≤`; "2 · 10^10 tak" hai 64-bit ginti.

Humne kaise test kiya:

- Brute force ne, har pair aazmakar, har chhota test check kiya.
- Jin tests me kai pairs theek `X` ke hain (saari keematein barabar, keematein pairs `v` aur `X - v` me bani) wo `<` pakadte hain.
- Kai barabar keematon wale tests `l <= r` aur `r - l + 1` pakadte hain.
- 2 · 10^5 snacks wale tests jahan har pair fit hai, ginti ko 19,999,900,000 tak le jaate hain aur `int` ginti pakadte hain.
- 2 · 10^5 snacks wale tests double loop se lagbhag 2 · 10^10 checks karwaate hain, limit se bahut upar.
- 1 snack, koi fit pair nahi, aur aage ya peeche sorted keematon wale tests sire check karte hain.

Aam galtiyan:

- Sort karna bhool jaana.
- `r - l + 1` jodna, ya `l <= r` tak loop chalana.
- `<` se compare karna.
- Ginti `int` me rakhna.
- Galat pointer chalana: fit ke baad `r` chalana ek aisi keemat phenk deta hai jo agle `l` ke saath abhi bhi fit ho sakti hai. Har case me wahi item phenko jo sach me khatam hai.
- Dono order ginna aur aadha karna bhool jaana.

Is chapter ki related problems: `closest-pair-to-target` (wahi 2 ungliyan, par target ke sabse paas wala jod dhoondhna), `count-triplets-below` (1 item fix karo, phir pairs bilkul yahan ki tarah gino), aur `count-pairs-in-range-sum` (wo pairs jinka jod 2 seemaon ke beech hai: is jaisi 2 ginti, ghataayi hui).

Interview follow-ups:

- **Agar jod theek `X` wale pairs ginne hon?** Jod `≤ X` wale pairs gino, phir jod `≤ X - 1` wale ghatao. Wahi function, do baar.
- **Agar `L` aur `R` ke beech jod wale pairs chahiye?** Ginti `≤ R` minus ginti `≤ L - 1`.
- **Agar keematein negative ho sakti hain?** Kuch nahi badalta. Sorting aur 2 cases ko sirf order chahiye, sign nahi.
- **Agar sort nahi kar sakte, kyunki list jaisi hai waisi rehni chahiye?** Pehle copy banao, ya indices sort karo. Ginti order par nirbhar nahi, to sorted copy par kaam theek hai.
- **Agar budget kai sawaalon ke liye badalta hai?** Ek baar sort karo. Har sawaal phir naya O(n) scan hai, ya har `l` ke liye binary search ke saath, har sawaal O(n log n).
- **Kya binary search doosre pointer ki jagah le sakta hai?** Haan: har `l` ke liye wo aakhri `r` binary search karo jisme `a[r] ≤ X - a[l]` aur `r > l`. Ye bhi O(n log n) hai. Two pointers aasan hai aur scan O(n) me karta hai.

**Revision card:** sort; `l = 0`, `r = n - 1`; jab tak `l < r`: agar `a[l] + a[r] ≤ X`, `count += r - l`, `l++`; nahi to `r--`. O(n log n), 64-bit ginti.

**Jab input ka order maayne nahi rakhta, use sort karo, aur siron se 2 ungliyon ko har kadam 1 item tay karne do: ek fit partners ka poora block ek saath ginta hai.**
