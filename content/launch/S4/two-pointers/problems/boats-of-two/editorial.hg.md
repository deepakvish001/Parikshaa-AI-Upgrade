## Samasya

**`n` wazan aur ek limit `L` di hai (har wazan zyada se zyada `L`). Logon ko naavon me bithao, har naav me zyada se zyada 2 log, aur har naav ka kul wazan zyada se zyada `L`. Naavon ki sabse chhoti ginti print karo.**

```
Input:
8 150
45 80 60 95 70 55 100 120

Output:
5
```

Sorted, wazan `45 55 60 70 80 95 100 120` hain. Sabse bhaari, 120, kisi ke saath nahi baith sakta: sabse halka bhi `120 + 45 = 165` banata hai. Phir `100 + 45`, `95 + 55` aur `80 + 60` naav share karte hain, aur 70 akela jaata hai. Ye 5 naavein hain, aur koi plan 4 use nahi karta.

## Samasya samjho

Turant code par mat koodo. Jo problem "sabse chhoti ginti" maangta hai wo aksar chatur combinations aazmaane ko lalchaata hai. Pehle pakka karte hain ki ek naav kya ho sakti hai.

Naav me **1 insaan ya 2 log** hote hain, kabhi 3 nahi. 1 insaan ke saath wo hamesha allowed hai, kyunki har wazan zyada se zyada `L` hai. 2 logon ke saath tab allowed hai jab unka jod zyada se zyada `L` ho. To poora problem ye hai: **jitni ho sakein utni alag-alag jodiyan chuno, jahan har jodi fit ho.** Har jodi 1 naav bachaati hai. Agar hum `k` jodiyan banaate hain, to jodiyon ke liye `k` naavein aur akele logon ke liye `n - 2k` naavein, kul `n - k` naavein. Sabse kam naavein matlab sabse zyada jodiyan.

Wo details jo output tay karti hain:

- **Har naav me zyada se zyada 2 log.** `L = 100` ke saath 20 kg ke 5 log bhi 3 naavein lete hain.
- **Theek `L` allowed hai.** `L = 150` par `55 + 95 = 150` fit hota hai. Test `≤` hai, `<` nahi.
- **Har wazan zyada se zyada `L` hai.** Koi peeche nahi chhootta; jawab hamesha hai.
- **Input sorted nahi hai.** Wazan kisi bhi order me aate hain.

Hal ka dhaancha, hal jaanne se pehle:

```
read n, L and the weights -> choose the most pairs that fit -> print n - pairs
```

> **Note:** Jab problem kahe "har group me zyada se zyada 2", to use "main kitni jodiyan bana sakta hoon" me badlo. Jodiyan ginna aksar groups ginne se kahin aasan hota hai.

### Input ke baare me sawaal

- Kitne yatri? **1 se 10^5 tak.**
- `L` kitna bada? **1 se 10^6 tak.**
- Ek wazan kitna bada? **1 se `L` tak.**
- Kya 2 log same wazan ke ho sakte hain? **Haan.** Kya koi theek `L` ka ho sakta hai? **Haan,** aur tab wo hamesha akela jaata hai.
- Kya list sorted hai? **Nahi.**

### Output ke baare me sawaal

- Kya hamesha jawab hai? **Haan,** zyada se zyada `n` naavein, har ek ke liye 1.
- Sabse chhota mumkin jawab kya hai? **Lagbhag `n / 2`,** upar round kiya, jab sab jodi bana sakein.
- Kya 2 wazan ka jod overflow ho sakta hai? **Nahi.** `2 · 10^6` `int` limit se bahut neeche hai.

Chhote sawaal, par ye code ko shakal dete hain: `≤`, "zyada se zyada 2", aur pehle sort karne ki zaroorat.

Ab task pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo pehle kuch cases haath se nikaalte hain.

**Example 1:** `L = 150`, wazan `45 80 60 95 70 55 100 120` → 5.

**Kyun ye example?** Isme ek insaan hai jise akela jaana hi hai (120), 3 jodiyan jo fit hoti hain, unme se 1 theek limit par (`95 + 55 = 150`), aur beech me ek bacha hua (70). Ye 8 numbers me greedy ki poori kahani hai.

**Example 2:** `L = 100`, wazan `60 70 80 90` → 4.

**Kyun ye example?** Har koi `L` ke aadhe se bhaari hai, to koi jodi fit nahi hoti. Jawab `n` hai, sabse bada mumkin. Jodi banane ka koi bhi niyam yahan sabko akela chhodna chahiye.

**Example 3:** `L = 100`, wazan `20 20 20 20 20` → 3.

**Kyun ye example?** Wazan ke hisaab se saare 5 1 naav me fit ho jaate. Jawab 3 sirf "zyada se zyada 2 log" niyam ki wajah se hai. Ye us code ko pakadta hai jo wazan allow kare tab tak log jodta rehta hai.

Chalo Example 1 par sorted list `45 55 60 70 80 95 100 120` ke saath index 0 se shuru karte hain, aur sabse bhaari insaan, 120, ke baare me sochte hain.

- 120 ko naav chahiye, hum kuch bhi karein.
- 120 ke saath kaun baith sakta hai? Koi jo zyada se zyada `150 - 120 = 30` ho. Sabse halka 45 hai, bahut bhaari. **Koi nahi** baith sakta. 120 akela jaata hai.
- Agla sabse bhaari, 100. Zyada se zyada 50 ka partner: 45 fit hota hai. Kya 100 ko 45 lena chahiye?
- Agar 100 45 leta hai, to agla sabse bhaari, 95, ko zyada se zyada 55 chahiye: 55 fit hota hai. Phir 80 ko zyada se zyada 70 chahiye: 60 fit hota hai (aur 70 bhi hota). Phir 70 akela bachta hai.

Ye `1 + 1 + 1 + 1 + 1 = 5` naavein deta hai. Kya 4 kar sakte hain? 8 logon ke saath 4 naavon ko 4 jodiyan chahiye, aur 120 kisi jodi me nahi. To nahi. 5 jawab hai.

Observations:

- **Sabse bhaari insaan ko abhi naav chahiye hi,** to har kadam par asli chunaav sirf unka partner hai.
- **Agar sabse bhaari sabse halke ke saath nahi baith sakta, to kisi ke saath nahi baith sakta.** Baaki sab kam se kam sabse halke jitne bhaari hain.
- **Sabse halka insaan sabse "lachila" partner hai.** Jo kisi ke saath fit hota hai wo sabse halke ke saath bhi fit hota hai.
- **2 halke logon ki jodi ek halka insaan barbaad karti hai.** Halka insaan keemti hai kyunki wo kisi bhaari ko bacha sakta hai.

### Brute force

Sabse surakshit idea: "sabse kam naavein" barabar "sabse zyada jodiyan", to jodiyon ki har mumkin ginti `k` try karo aur check karo ki kya `k` jodiyan ban sakti hain.

`k` kaise check karein? Ek chhota exchange tark madad karta hai. Agar koi bhi `k` jodiyan maujood hain, to `2k` **sabse halke** log bhi `k` jodiyan bana sakte hain: jodi ke har insaan ko ek halke bina use hue insaan se badlo, aur jodi phir bhi fit hoti hai. Aur `2k` diye gaye log theek tab jode ja sakte hain jab unme sabse halka sabse bhaari ke saath chale: `w[0] + w[2k-1] ≤ L`, `w[1] + w[2k-2] ≤ L`, aur aage. To:

```
sort w
best = 0
for k = 0 to n / 2:
    if w[i] + w[2k - 1 - i] <= L for every i < k:
        best = k
print n - best
```

Ye sahi hai aur bharosa karna aasan hai, aur ye hamara `brute.py` hai. Ye kitna slow hai? Har `k` ke liye ye `k` tak checks karta hai, to lagbhag `1 + 2 + ... + n/2 ≈ n^2 / 8` checks, `n = 10^5` par 10^9 se zyada. Ek aur slow tareeka, C++ program `wrong-scan-all.cpp`, sahi greedy follow karta hai par har partner poori list dobara scan karke dhoondhta hai, lagbhag `n^2 / 2 = 5 · 10^9` kadam. Hamare sabse bade tests par ye 1 second ki limit ke saamne 4 second se zyada chalta hai.

> **Note:** Sahi greedy niyam ko slow tareeke se lagaana phir bhi slow hai. Niyam milne ke baad poochho ki agla partner O(1) me kaise milega.

### Optimal

Observations niyam seedha dete hain: **sabse bhaari insaan lo; agar sabse halka unke saath fit hota hai, to wo share karte hain; warna sabse bhaari akela jaata hai.** Sort ke baad bacha hua sabse bhaari right sire par hai aur bacha hua sabse halka left sire par, to two pointers ye kaam karte hain:

```
sort w
l = 0, r = n - 1, boats = 0
while l <= r:
    if l < r and w[l] + w[r] <= L:
        l = l + 1          // the lightest joins
    r = r - 1              // the heaviest leaves in this boat
    boats = boats + 1
print boats
```

Chalo Example 1, sorted `45 55 60 70 80 95 100 120`, `L = 150`, par chalte hain:

- `l = 0, r = 7`: `45 + 120 = 165 > 150`. 120 akela. Naav 1. `r = 6`.
- `l = 0, r = 6`: `45 + 100 = 145 ≤ 150`. Share. Naav 2. `l = 1, r = 5`.
- `l = 1, r = 5`: `55 + 95 = 150 ≤ 150`. Share, theek bhari hui. Naav 3. `l = 2, r = 4`.
- `l = 2, r = 4`: `60 + 80 = 140 ≤ 150`. Share. Naav 4. `l = 3, r = 3`.
- `l = 3, r = 3`: sirf 70 bacha. `l < r` false hai, to 70 akela jaata hai. Naav 5. `r = 2`.
- `l = 3 > r = 2`: ruko.

5 naavein, haath wale jaisa. Example 3, `20 20 20 20 20`, par: `20 + 20` fit, naav 1; `20 + 20` fit, naav 2; 1 insaan bacha, naav 3. Loop kabhi naav me 3rd insaan nahi bithata, kyunki har kadam `l` ko zyada se zyada ek baar hilata hai.

**Ye sahi kyun hai?** Hum dikhaate hain ki greedy ki pehli naav kisi best plan ka hissa hai; phir wahi tark bache hue logon par dohrata hai.

- **Case 1: sabse bhaari `H` sabse halke `x` ke saath fit nahi hota.** Tab `H` kisi ke saath fit nahi hota, to har plan me `H` akela hai. Greedy bhi yahi karta hai.
- **Case 2: `H` `x` ke saath fit hota hai.** Koi bhi best plan lo. Agar `H` pehle se `x` ke saath baitha hai, ho gaya. Agar `H` akela hai, `x` ko `H` ki naav me le aao: `x` ki purani naav ek insaan kho deti hai (phir bhi theek), aur `H` ki naav fit hoti hai kyunki `x + H ≤ L`. Agar `H` kisi aur `y` ke saath baitha hai, `x` aur `y` ko swap karo. `H` aur `x` case ki wajah se fit hote hain. `y` wahan jaata hai jahan `x` tha: akela, jo hamesha theek hai, ya `x` ke purane partner `z` ke saath. Wo naav bhi fit hoti hai: `z ≤ H` kyunki `H` sabse bhaari hai, to `y + z ≤ y + H ≤ L`, aur `y + H ≤ L` kyunki `y` `H` ke saath baitha tha. Har case me naavon ki ginti nahi badhti.

To koi best plan greedy ki naav se shuru hota hai, aur baaki par ise dohraane se greedy ka poora plan ek best plan hai.

Ab lalchaane wale galat raaste.

Pehla hai sort ke baad **padosiyon** ki jodi banana: sabse halka 2nd sabse halke ke saath, aur aage. Ye saaf-suthra lagta hai. **Lekin ye galat jawab deta hai!** `L = 5` aur wazan `1 2 3 4` ke saath padosi `1 + 2` (fit) dete hain, phir `3 + 4 = 7` (nahi), to `3` aur `4` akele jaate hain: 3 naavein. Best `4 + 1` aur `3 + 2` hai: 2 naavein. 2 halke logon ne naav share karke wo madad barbaad kar di jo ek bhaari insaan ko chahiye thi. Seekh: sabse bhaari ka partner sabse halka hona chahiye, milta-julta wazan nahi.

Doosra hai sabse bhaari ko **agle sabse bhaari** ke saath try karna. Example 1 par ye `120 + 100`, `100 + 95`, `95 + 80` aur aage try karta hai: `80 + 70 = 150` tak koi fit nahi hota. Har bhaari insaan akela jaata hai, tab bhi jab sabse halka unke saath fit ho jaata. Ye 6 print karta hai. Seekh: 2 bhaari logon ki jodi lagbhag kabhi fit nahi hoti, aur jab sabse bhaari ka partner fail ho, to greedy ko **sabse zyada** mumkin partner try karna chahiye, sabse kam nahi.

Teesra hai "zyada se zyada 2" niyam bhool jaana aur jab tak wazan fit ho sabse halke logon ko jodte rehna. Example 3 par ye 20 kg ke saare 5 logon ko 1 naav me rakh kar 1 print karta hai. Group ki seemaayein utni hi dhyan se padho jitni numbers ki.

`≤` ki jagah `<` wali chook bhi hai: `L = 150` par `55 + 95 = 150` allowed hai. Hamare tests me bahut jodiyan hain jo naav theek bharti hain, to `<` zyada naavein deta hai.

> **Note:** Exchange tark se hi greedy par bharosa hota hai. Koi bhi best jawab lo, use kadam dar kadam greedy ke jawab me badlo, aur dikhao ki koi kadam use bura nahi banata.

**C++: sort, phir `long long` wazan par two pointers.**

```cpp
sort(w.begin(), w.end());
int l = 0, r = n - 1;
long long boats = 0;
while (l <= r) {
    if (l < r && w[l] + w[r] <= cap) l++;
    r--;
    boats++;
}
cout << boats << "\n";
```

Shart `l < r` tab maayne rakhti hai jab 1 insaan bacha ho: uske bina `w[l] + w[r]` us insaan ko do baar ginta hai, aur ek halka insaan "khud ke saath naav share" karta. Ginti sahi reh jaati hai, kyunki loop phir bhi 1 naav ke baad khatam hota hai, par jo version ye bhi print kare ki kaun kiske saath baitha, wo same insaan ko do baar print karega. `l < r` rakho, taaki code wahi kahe jo matlab hai.

**Java: `long[]` sort karo.**

```java
long[] w = new long[n];
for (int i = 0; i < n; i++) w[i] = in.nextLong();
Arrays.sort(w);
int l = 0, r = n - 1;
long boats = 0;
while (l <= r) {
    if (l < r && w[l] + w[r] <= cap) l++;
    r--;
    boats++;
}
System.out.println(boats);
```

Primitives ke array par `Arrays.sort` ek quicksort hai. Uska slow worst case sirf un inputs par hai jo jaan-boojhkar uske khilaaf banaaye gaye hon; hamare tests random hain, aur wo is problem ka mudda nahi. Agar kabhi aise tests milen, to sort se pehle array shuffle karo, jiska kharcha O(n) hai.

## Code likho

Agar walk-through saaf hai, to code chhota hai. Pehle sanity checks:

- Kya pointers shuru hone se pehle list sorted hai?
- Kya har kadam theek 1 naav use karta hai aur hamesha `r` hilata hai?
- Kya `l` sirf tab hilta hai jab jodi fit ho, aur sirf jab `l < r`?
- Kya test `w[l] + w[r] <= L` hai, `≤` ke saath?
- Kya loop `l <= r` tak chalta hai, taaki aakhri akele insaan ko naav mile?
- Kya naav me kabhi 3rd insaan nahi hai?

[[code-tabs]]

Saare 5 programs sort karte hain, phir wahi loop chalaate hain. C `qsort` ek aise comparison ke saath use karta hai jo -1, 0 ya 1 lautata hai (kabhi `a - b` nahi, jo badi values par overflow ho sakta hai). JavaScript `Float64Array` sort karta hai, jo numbers ko value se sort karta hai; saadhaaran array ka bina compare function wala `sort()` unhe text ki tarah sort karta, 100 ko 45 se pehle rakhta.

## Jaancho aur seekho

Chalo code ko Example 1 par chalaate hain aur har naav ko nikalte dekhte hain.

[[visual:ghat-boats-dry-run]]

Sabse bhaari, 120, ko koi partner nahi milta aur wo akela nikalta hai. Phir 3 naavein sabse bhaari aur sabse halke ko saath lekar nikalti hain, beech wali theek bhari hui. Aakhir me 70 akela bacha hai aur akela nikalta hai.

**Time complexity:** sort ke liye O(n log n), phir loop ke liye O(n), kyunki har kadam kam se kam 1 insaan hataata hai. `n = 10^5` par loop lagbhag 10^5 kadam hai, har partner ke liye poori list scan karne ke lagbhag 5 · 10^9 ke saamne.

**Space complexity:** wazan ke liye O(n); loop ko O(1) aur chahiye.

Dilchasp observations:

- **Zyada se zyada 2 wale sabse kam groups matlab sabse zyada jodiyan.** `boats = n - pairs`.
- **Sabse bhaari tay karta hai.** Use abhi naav chahiye, to sirf sawaal unka partner hai.
- **Sabse halka try karne ke liye sabse accha partner hai.** Agar sabse halka fit nahi hota, to koi nahi hota.
- **Sort dono ummeedwaaron ko 2 siron par rakhta hai.** Isi se two pointers mumkin hote hain.
- **Exchange tark hi saboot hai.** Koi bhi best plan bina naav badhaaye greedy ke plan me badla ja sakta hai.

Humne kaise test kiya:

- Brute force, sabse bada `k` jisme `2k` sabse halke jode ja sakein, ne har chhota test check kiya.
- Jin lists me halke log ek doosre ke paas baithe hain wo padosiyon ki jodi pakadti hain.
- Jin lists me 2 sabse bhaari kabhi saath fit nahi hote wo sabse bhaari aur agle sabse bhaari ki jodi pakadti hain.
- Bahut halke logon ki lists naav me 3 bithana pakadti hain.
- Theek `L` jodne wali jodiyon ki lists `≤` ki jagah `<` pakadti hain.
- `10^5` logon ki lists poori list scan ko seconds tak chalaati hain.

Aam galtiyan:

- Sort ke baad padosiyon ki jodi banana.
- Sabse bhaari ko agle sabse bhaari ke saath jodna.
- Naav me 3 ya zyada log allow karna.
- `≤` ki jagah `<` use karna.
- Sort karna bhool jaana, ya JavaScript me numbers ko text ki tarah sort karna.
- Loop ko `l < r` par rokna aur aakhri akele insaan ko bhool jaana.

Is chapter ke jude problems: `squares-of-sorted-signed` (chhor wali value sire par hai; use lo aur chhota karo), `budget-pair-count-sorted` (budget tak ke jod wali jodiyan gino, wahi `w[l] + w[r]` test), aur `container-max-water` (wo sira hilao jo behtar nahi kar sakta).

Interview ke agle sawaal:

- **Agar naav 3 log tak le ja sake?** Saada greedy ab nahi chalta; problem bahut mushkil ho jaata hai (ek tarah ka bin packing). Chhote `n` ke saath subsets par search imaandaar jawab hai.
- **Agar har naav ki apni limit ho?** Naavein bhi sort karo, aur sabse badi naav ko pehle sabse bhaari insaan se milao; ye 2 sorted lists par greedy ban jaata hai.
- **Agar ye bhi print karna ho ki kaun kiske saath baitha?** Sort se pehle wazan ke saath original indexes rakho, aur har kadam par jodi print karo.
- **Agar wazan pehle se sorted hon?** Tab sort chhoot jaata hai aur poora kaam O(n) hai.
- **Agar yatri ek-ek karke aayen aur turant baithna ho?** Ye online problem hai, aur koi niyam hamesha best offline plan se mel nahi kha sakta; wo bahut baad ka topic hai.

**Revision card:** sort; `l = 0`, `r = n - 1`; jab tak `l <= r`: agar `l < r` aur `w[l] + w[r] <= L`, `l++`; `r--`; `boats++`. Sabse bhaari sabse halke ke saath, ya sabse bhaari akela. O(n log n).

**Jab har group me zyada se zyada 2 hon, to sabse bhaari ko abhi jaana hai aur sabse halka wo partner hai jiske fit hone ka sabse zyada chance hai: sort karo, 2 siron ki jodi banao, aur exchange tark ko batane do ki ye kabhi bura kyun nahi.**
