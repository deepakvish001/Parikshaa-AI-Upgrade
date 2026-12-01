## Samasya

**`n` numbers panels ke ek circle me baithe hain. `q` commands chalao: har number ko `k` panel scroll karo, panel `p` ka number badlo, ya panel `p` ka number print karo.**

```
Input:
5 7
10 20 30 40 50
1 2
3 1
3 3
2 4 99
1 -3
3 1
3 5

Output:
40
10
99
10
```

Shuru me panels dikhate hain 10 20 30 40 50. 2 ka scroll har number ko 2 panel aage le jaata hai, aur aakhri 2 ghoom kar aage aa jaate hain: 40 50 10 20 30. To panel 1 40 dikhata hai aur panel 3 10. Phir panel 4 ka number, jo 20 hai, 99 ban jaata hai: 40 50 10 99 30. -3 ka scroll har number ko 3 panel peeche le jaata hai: 99 30 40 50 10. Panel 1 99 dikhata hai aur panel 5 10.

Yahan algorithm 1 chhota sa idea hai: numbers ko mat hilao, yaad rakho ki wo kitna hile. Traps us 1 number ke arithmetic me hain. Wo negative hota hai, overflow kar sakta hai, aur jo 2 languages hum sabse zyada use karte hain, C++ aur Java, dono `%` aise nikaalte hain jo logon ko chaunka deta hai. Isiliye ye problem language traps wale chapter me hai.

## Samasya samjho

Seedha code par mat kudo. Pehle pakka karo ki poocha kya gaya hai.

Statement ko hisson me todo:

- **Panels fixed hain, numbers hilte hain.** Panel 1 hamesha wahi physical panel hai. Scroll badalta hai ki wo kaunsa number dikhata hai.
- **`k` ka scroll panel `p` ke number ko panel `p + k` par bhejta hai**, circle me ginte hue. Panel `n` ke baad phir panel 1 aata hai.
- **Negative `k` peeche scroll karta hai.** -3 panel `p` ke number ko panel `p - 3` par bhejta hai, phir se circle me.
- **Change `2 p v`** panel ke abhi ke roop ke baare me hai: jo number panel `p` is pal dikhata hai, wo `v` ban jaata hai. Phir wo baaki numbers ki tarah aage ke scrolls ke saath hilta hai.
- **Sawaal `3 p`** poochta hai ki panel `p` abhi kya dikhata hai.

Solution ka dhaancha, use jaanne se pehle hi:

```
read the numbers once -> keep 1 offset for all scrolls -> turn each panel into a stored index -> change or read that index -> print all answers at once
```

> **Note:** `n` ka scroll har number ko wapas wahin le aata hai. To sirf `k` modulo `n` maayne rakhta hai. 3 panels par 10^18 ka scroll 1 ke scroll jaisa hai, kyunki 10^18 = 3 · 333333333333333333 + 1.

### Input ke baare me sawaal

- Kitne panels aur commands? **Har ek 1 se 10^5 tak.** Agar har scroll saare `n` numbers hilaye, to 10^5 · 10^5 = 10^10 moves tak. Bahut slow.
- `k` kitna bada? **-10^18 se 10^18 tak.** Ye 64-bit `long long` ya `long` me fit hota hai, `int` me nahi.
- Kul scroll kitna bada ho sakta hai? 10^18 ke 10^5 scrolls tak: 10^23. Signed 64-bit integer 9223372036854775807 par khatam hota hai, lagbhag 9.2 · 10^18. To `k` values ka seedha sum fit **nahi** hota. Hume chalte-chalte chhota karna padega.
- Panels ke numbers kitne bade? -10^9 aur 10^9 ke beech. Wo `int` me fit hote hain; hum unhe kabhi jodte nahi, sirf store aur print karte hain.
- Kya `n` 1 ho sakta hai? **Haan.** Tab har scroll kuch nahi badalta.

### Output ke baare me sawaal

- Kitni lines? Type 3 ke har command ke liye 1, aur kam se kam 1 hai.
- Kya jawab unique hai? **Haan.** Har jawab us panel par ka 1 number hai.

Ab task samajh aa gaya. Chalo solution dhoondhte hain.

## Hal tak pahuncho

Chhote cases haath se dekho aur samjho kya hota hai.

**Example 1:** upar wala sample, jawab 40, 10, 99 aur 10.

**Kyun ye example?** Isme aage ka scroll, beech me ek change, aur peeche ka scroll hai. Change pehle scroll ke baad panel 4 par lagta hai, to program ko dhoondhna padta hai ki panel 4 par dikhne wala number asal me kahan stored hai. Ye mapping ki sabse aam galti bhi pakadta hai: jahan offset ghatana tha wahan jodne se pehle hi sawaal ke liye 40 ki jagah 30 aata hai.

**Example 2:**

```
3 12
7 8 9
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
1 1000000000000000000
3 1
3 2
```

Jawab hain 9 aur 7.

**Kyun ye example?** 10^18 ke 10 scrolls ka total 10^19 hai, jo signed 64-bit integer se zyada hai. 10^19 = 3 · 3333333333333333333 + 1, to poori cheez bas 1 ka 1 scroll hai: panels dikhate hain 9 7 8. Jo program har `k` ko 1 bade variable me jodta hai aur sirf aakhir me chhota karta hai, wo 10th scroll par overflow karta hai aur galat remainder paata hai.

**Example 3:**

```
3 5
5 6 7
1 -1
3 1
2 3 -4
1 -1000000000000000000
3 2
```

Jawab hain 6 aur -4.

**Kyun ye example?** Isme chhote aur bahut bade peeche ke scrolls hain. -1 har number ko 1 panel peeche le jaata hai: 6 7 5. -10^18 = 3 · (-333333333333333334) + 2, to doosra scroll 2 ke aage ke scroll jaisa hai. Jo program negative left side ke saath remainder leta hai, ya unsigned size ke against, wo inhe galat karta hai.

Humne kya notice kiya?

- **Numbers circle me apna order kabhi nahi badalte.** Scroll sirf poore circle ko ghumata hai. To hum numbers ko wahin rakh sakte hain jahan wo shuru me the, ek array `b` me, aur 1 number `off` rakh sakte hain: circle kul kitna aage ghooma.
- **Sirf `off` modulo `n` maayne rakhta hai.** Hum `off` ko 0 aur `n - 1` ke beech rakhte hain.
- **Har panel 1 index par map hota hai.** Agar circle `off` aage ghooma hai, to panel `p` ka number panel `p - off` par shuru hua tha, circle me ginte hue.
- **Change aur sawaal ek hi mapping use karte hain.** Index dhoondho, phir wahan `b` me likho ya padho.

Par pehle ek slow solution banate hain jis par poora bharosa ho.

### Brute force

Bilkul wahi karo jo ticker karta hai: numbers hilao.

```
for each command:
    if 1 k: s = k mod n; new[i] = a[(i - s) mod n] for every i; a = new
    if 2 p v: a[p - 1] = v
    if 3 p: print a[p - 1]
```

0-based positions ke saath, `s` ke aage ke scroll ke baad naya panel `i` wo dikhata hai jo purana panel `i - s` dikhata tha. Python me `%` kabhi negative nahi hota, to `(i - s) % n` hamesha valid index hai.

Ye sahi kyun hai? Ye har command ke baad `a` ko panels ke dikhne ke barabar rakhta hai, to change aur sawaal seedhe hain.

Kitna fast hai? Har scroll O(n) ka hai. `n = q = 10^5` aur zyadatar scrolls ke saath, lagbhag 10^10 moves. Humne ise C++ me `std::rotate` ke saath likha, jo numbers ko apni jagah hilata hai, aur apne test par chalaya jisme 10^5 numbers aur lagbhag 9 · 10^4 scrolls hain. Hamari machine par lagbhag 5.5 seconds lage. Limit 1 second hai. Hum ise sirf chhote tests ke checker ki tarah rakhte hain.

### Optimal

Hum numbers hilana band karte hain.

**State.** Array `b` shuru ke numbers rakhta hai aur kabhi nahi hilta. Number `off` batata hai ki circle kitna aage ghooma, modulo `n`. Shuru me `off = 0`.

**Scroll.** `off` ban jaata hai `(off + k) mod n`. Aur kuch nahi badalta. Ye O(1) hai, `k` chahe kitna bhi bada ho.

**Mapping.** 0-based panels lo: `i = p - 1`. `off` ke ghumaav ke baad, panel `i` ka number wo 1 hai jo panel `i - off` par shuru hua tha. To `b` me uska index `(i - off) mod n` hai, jahan `mod` matlab maths wala remainder, hamesha 0 aur `n - 1` ke beech.

Minus kyun? Example 1 ka pehla 2 ka scroll socho. Jo number index 0 par shuru hua tha (wo 10 hai) ab panel index 2 par hai. Ulti taraf se, panel index 2 index 2 - 2 = 0 ka number dikhata hai. Panel index 0 index 0 - 2 = -2 ka number dikhata hai, jo 5 ke circle me index 3 hai (wo 40 hai). Ye picture se milta hai: 40 50 10 20 30.

**Change `2 p v`.** `b[(p - 1 - off) mod n] = v`.

**Sawaal `3 p`.** `b[(p - 1 - off) mod n]` print karo.

Chalo Example 1 ko `b = [10, 20, 30, 40, 50]` aur `off = 0` ke saath chalate hain:

- `1 2`: `off = (0 + 2) mod 5 = 2`.
- `3 1`: index `(0 - 2) mod 5 = 3`, to hum `b[3] = 40` print karte hain.
- `3 3`: index `(2 - 2) mod 5 = 0`, to hum `b[0] = 10` print karte hain.
- `2 4 99`: index `(3 - 2) mod 5 = 1`, to `b[1]` 99 ban jaata hai. Ab `b = [10, 99, 30, 40, 50]`.
- `1 -3`: `off = (2 - 3) mod 5 = -1 mod 5 = 4`.
- `3 1`: index `(0 - 4) mod 5 = 1`, to hum `b[1] = 99` print karte hain.
- `3 5`: index `(4 - 4) mod 5 = 0`, to hum `b[0] = 10` print karte hain.

Jawab hain 40, 10, 99 aur 10. Sahi. Dhyaan do ki `b` exactly 1 jagah badla, us 1 change command ke liye. Scrolls ne use kabhi nahi chhua.

Ab Example 2: `b = [7, 8, 9]`. Har scroll 10^18 jodta hai, aur 10^18 mod 3 = 1. To 10 scrolls ke baad `off` chala 1, 2, 0, 1, 2, 0, 1, 2, 0, 1. `3 1` index `(0 - 1) mod 3 = 2` padhta hai, jo 9 hai. `3 2` index `(1 - 1) mod 3 = 0` padhta hai, jo 7 hai. Sahi, aur `off` kabhi 2 se bada nahi hua.

Aakhir me Example 3, waise hi jaise C++ nikaalta hai, `off = ((off + k % n) % n + n) % n` aur index `(p - 1 - off + n) % n` ke saath. Yahan `b = [5, 6, 7]` aur `off = 0`:

- `1 -1`: C++ me `-1 % 3` -1 hai. Phir `(0 - 1) % 3` phir se -1 hai, `-1 + 3` 2 hai, aur `2 % 3` 2 hai. To `off = 2`.
- `3 1`: index `(0 - 2 + 3) % 3 = 1`, to hum `b[1] = 6` print karte hain.
- `2 3 -4`: index `(2 - 2 + 3) % 3 = 0`, to `b[0]` -4 ban jaata hai. Ab `b = [-4, 6, 7]`.
- `1 -1000000000000000000`: C++ me `-1000000000000000000 % 3` -1 hai, kyunki 10^18 1 bachata hai aur sign left side ke peeche chalta hai. Phir `(2 - 1) % 3` 1 hai, `1 + 3` 4 hai, aur `4 % 3` 1 hai. To `off = 1`.
- `3 2`: index `(1 - 1 + 3) % 3 = 0`, to hum `b[0] = -4` print karte hain.

Jawab hain 6 aur -4. Sahi. Beech ki values dekho: sabse badi 4 thi. Bhale hi `k` -10^18 tha, pehle `%` ke baad humne jo bhi nikaala wo 2n se bada nahi tha. Jaldi chhota karne ka poora matlab yahi hai.

**Ye sahi kyun hai?** Daava: kitne bhi commands ke baad, panel `i` `b[(i - off) mod n]` dikhata hai. Shuru me `off = 0`, aur panel `i` `b[i]` dikhata hai. `k` ka scroll panel `j` ke number ko panel `j + k` par bhejta hai. To naya panel `i` wo dikhata hai jo purana panel `i - k` dikhata tha, jo `b[(i - k - off) mod n]` tha. Wo hai `b[(i - (off + k)) mod n]`, naye `off` ke saath bilkul daava. `off` ko modulo `n` chhota karna kisi `(i - off) mod n` ko nahi badalta. Change us 1 cell me likhta hai jo panel `p` dikhata hai, to daava saare panels ke liye sach rehta hai.

**Kitna fast hai?** Padhna O(n) hai. Har command O(1) hai: scroll ke liye 1 remainder, change ya sawaal ke liye 1 index aur 1 array access. Kul O(n + q). Hamara C++ reference sabse bade tests par lagbhag 10 ms me chala, aur Python wala ek second se kaafi kam me.

### Jahan language kaat-ti hai

Idea ho gaya. Is editorial ka baaki hissa `mod` ko sahi likhne ke baare me hai, kyunki jin 3 languages ko hum compare karte hain wo sab kisi na kisi tarah maths se asahmat hain.

**Trap 1: negative numbers ke liye `%` `mod` nahi hai.** C++ aur Java me `a % n` `a` ka sign leta hai. To `-7 % 5` -2 hai, 3 nahi. Python ka `%` `n` ka sign leta hai, to Python me `-7 % 5` 3 hai. JavaScript C++ jaisa chalta hai. Hamari mapping me `p - 1 - off` negative hai jaise hi `p - 1 < off`, jo hamesha hota hai. Safe forms hain:

```cpp
off = ((off + k % n) % n + n) % n;          // C++: off stays in 0..n-1
long long idx = (p - 1 - off + n) % n;      // p - 1 and off are both in 0..n-1
```

```java
off = Math.floorMod(off + k % n, (long) n); // Java: never negative for n > 0
int idx = (int) Math.floorMod(p - 1 - off, (long) n);
```

Ye fark aata kahan se hai? Har language ye rule rakhti hai: `a == (a / n) * n + a % n`. Fark division me hai. C++, Java aur JavaScript `a / n` ko 0 ki taraf round karte hain, to -7 / 5 -1 hai, aur phir -7 % 5 ko -7 - (-5) = -2 hona hi padta hai. Python ka `//` neeche ki taraf round karta hai, minus infinity ki taraf, to -7 // 5 -2 hai, aur phir -7 % 5 ko -7 - (-10) = 3 hona padta hai. Dono imaandaar hain; unme se sirf 1 wo remainder hai jo index ke liye chahiye. Java ke `Math.floorDiv` aur `Math.floorMod` Java me bane Python wale versions hain.

`((x % n) + n) % n` kyun chalta hai? Pehla `%` -(n - 1) se n - 1 tak ki value deta hai. `n` jodne se wo 1 se 2n - 1 ho jaati hai, kabhi negative nahi. Aakhri `%` use 0 se `n - 1` me le aata hai. Index ke liye hum pehla `%` chhod sakte hain: `p - 1 - off` pehle se -(n - 1) aur n - 1 ke beech hai, to `+ n` aur 1 `%` kaafi hain.

**Trap 2: scrolls ka total overflow karta hai.** `off += k` rakhna aur sirf panel padhte waqt chhota karna lubhata hai, sahi `((x % n) + n) % n` ke saath. Python me ye theek hai. C++ aur Java me ye toot-ta hai: 10^18 ke 10 scrolls 10^19 banate hain, aur `long long` 9223372036854775807 par ruk jaata hai. C++ me signed overflow undefined behaviour hai; practice me value 2^64 = 18446744073709551616 se ghoom jaati hai. Java me ye defined hai, aur waise hi ghoomta hai. Dono tarah 10^19 ban jaata hai 10^19 - 2^64 = -8446744073709551616. Wo number 3 ka multiple hai, par 10^19 nahi. To remainder galat hai. Fix ye hai ki har `k` ko jodne se pehle chhota karo: `k % n` -(n - 1) aur n - 1 ke beech hai, aur `off` `n` se neeche rehta hai, to sum chhota sa hai.

> **Note:** Modulus ke andar bade sums ka general rule hai jodne se pehle chhota karna. `(a + b) mod n` barabar hai `((a mod n) + (b mod n)) mod n` ke, to jaldi chhota karne se kuch nahi khota, aur har beech ki value chhoti rehti hai.

**Trap 3: unsigned `size()` ke saath `%`.** C++ me `v.size()` ek `size_t` hai, ek unsigned 64-bit number. Jab tum `long long k` ke saath `k % v.size()` likhte ho, to C++ pehle `k` ko unsigned value bana deta hai. Negative `k` ban jaata hai 2^64 + k, ek bahut bada positive number. Phir `(2^64 + k) % n` `k mod n` ke barabar tabhi hai jab `n` 2^64 ko divide kare, yaani `n` 2 ki power ho. `n = 3` aur `k = -1` ke liye: 2^64 - 1 = 18446744073709551615, aur wo 3 se divide hota hai, to remainder 0 hai. -1 ka scroll bas gayab ho jaata hai. `n` ko signed `int` ya `long long` me rakho aur har `%` ke liye wahi use karo.

**Trap 4: mapping ki direction.** `(p - 1 + off) % n` likhna natural hai agar tum sochte ho "circle aage gaya, to jodo". Ye hamari zaroorat ka ulta hai. Code se pehle 1 chhote case se check karo: 1 ke scroll ke baad, panel 2 ko wo dikhana chahiye jo panel 1 dikhata tha.

**Trap 5: `k` `int` ya `double` me.** `k` 10^18 tak jaata hai, to `cin >> k` ko `long long` chahiye. Java me `StreamTokenizer` numbers ko `double` ki tarah padhta hai, jo sirf 2^53 ≈ 9 · 10^15 tak exact hai; 10^18 - 1 10^18 ban kar aayega. Hamara Java reference bytes khud ek `long` me padhta hai. JavaScript me `Number` ki bhi yahi limit hai, to hamara reference `k` ko `BigInt` banata hai, `% BigInt(n)` leta hai, aur tabhi chhote remainder ko wapas `Number` me badalta hai.

### Lubhane wale galat raaste

Ye wo programs hain jo humne sach me chalaye, aur unhone kya print kiya.

**Galat raasta 1: C++ me seedha `%`.** `off = (off + k) % n` aur `b[(p - 1 - off) % n]`.

**Lekin ye galat jawab deta hai!** Example 1 par, 2 ke scroll ke baad, sawaal `3 1` `b[(0 - 2) % 5]` maangta hai, jo `b[-2]` hai. Wo vector se pehle ki memory hai. Hamari machine par isne 40 ki jagah 0 print kiya; doosri machine par ye koi bhi kachra print kar sakta hai ya crash ho sakta hai. Ise `-fsanitize=address` ke saath build karo aur ye turant `heap-buffer-overflow` ke saath ruk jaata hai.

**Galat raasta 2: Java me seedha `%`.** Wahi 2 lines Java me. Java har index check karta hai, to program kachra print nahi karta: Example 1 par ye `ArrayIndexOutOfBoundsException: Index -2 out of bounds for length 5` ke saath ruk jaata hai. Ye runtime error hai.

**Galat raasta 3: bina chhota kiye `off += k`.** Example 2 par 10th jod overflow karta hai. `-fsanitize=undefined` ke saath program report karta hai `signed integer overflow: 9000000000000000000 + 1000000000000000000 cannot be represented in type 'long long int'`. Iske bina program chupchaap 9 aur 7 ki jagah 7 aur 8 print karta hai.

**Galat raasta 4: `k % b.size()`.** Example 3 par -1 ka scroll 0 ka scroll ban jaata hai, to ye 6 aur -4 ki jagah 5 aur 6 print karta hai. `-Wall -Wextra` is line ke baare me kuch nahi kehte. `-Wsign-conversion` kehta hai: wo warn karta hai ki `long long` ko `long long unsigned int` me badalna sign badal sakta hai.

**Galat raasta 5: mapping me `+ off`.** Example 1 par ye 40, 10, 99 aur 10 ki jagah 30, 50, 50 aur 40 print karta hai.

**Galat raasta 6: array ko sach me ghumao.** Sahi hai, par har scroll O(n), aur hamare sabse bade scroll test par ye lagbhag 5.5 seconds chala: TLE.

> **Note:** In 6 programs me se 3 kai tests pass karte hain. Galat raasta 3 har us test ko pass karta hai jisme scrolls chhote hain. Galat raasta 4 har us test ko pass karta hai jisme `n` 2 ki power hai ya koi `k` negative nahi. Galat raasta 6 har chhota test pass karta hai. Sirf har trap ke liye bane tests unhe pakadte hain, to submit se pehle aise tests khud banao.

## Code likho

Plan saaf hai, to code chhota hai. Pehle sanity checks:

- Kya `k` 64-bit variable me padha gaya?
- Kya har `k` `off` me jodne se pehle `% n` se chhota hua?
- Kya scroll ke baad `off` hamesha 0..n-1 me hai, negative `k` ke liye bhi?
- Kya index `(p - 1 - off + n) % n` hai, minus ke saath?
- Kya har `%` signed `n` se liya gaya, kabhi `size()` se nahi?
- Kya jawab 1 string me jama karke ek baar print hue?

[[code-tabs]]

C++ aur Java code line by line milte hain: `n`, `q` aur numbers padho, phir har command ke liye ya to `off` update karo ya index nikaal kar `b` me likho ya padho. C++ sign ko `+ n` se theek karta hai; Java `Math.floorMod` use karta hai. Python ko dono ki zaroorat nahi, kyunki positive `n` ke liye uska `%` kabhi negative nahi hota aur uske integers kabhi overflow nahi karte. C wahi karta hai jo C++. JavaScript `k` ko `BigInt` ki tarah chhota karta hai aur baaki chhoti `Number` values se karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalate hain aur `off`, har panel ka index, aur array `b` dekhte hain.

[[visual:ticker-offset-dry-run]]

`b` sirf ek baar badalta hai, change command ke liye. Har scroll sirf `off` ko hilata hai, aur har sawaal 1 subtraction aur 1 remainder hai.

**Time complexity:** O(n + q). Har command O(1) hai. Brute force ko O(q · n) chahiye, 10^10 moves tak.

**Space complexity:** `b` ke liye O(n).

Dilchasp baatein:

- **Nateeja nahi, harkat yaad rakho.** Poore array ka ghumaav 1 number hai. Yahi idea kai jagah aata hai: circular buffer ek head index rakhta hai, lazy segment tree ek pending add rakhta hai.
- **Alag languages me `%` ka matlab alag hai.** C++, Java aur JavaScript left side ka sign rakhte hain. Python right side ka sign rakhta hai. Maths 0 se `n - 1` chahta hai. Jaano ki tum kaunsa 1 use kar rahe ho.
- **Sahi formula bhi raaste me overflow kar sakta hai.** `((off % n) + n) % n` sahi maths hai, par `off` khud pehle 2^63 paar nahi karna chahiye.
- **Unsigned types negative numbers ko chupchaap badal dete hain.** `size()` ko signed value ke saath milana minus sign khone ka classic tareeka hai.

Humne ise kaise test kiya:

- Brute force ne, Python me, har chhota test check kiya.
- Example 1 aur kai chhote tests C++ (kachra) aur Java (runtime error) me seedha `%`, aur `+ off` mapping pakadte hain.
- 10^18 ya -10^18 ke paas 10 ya zyada scrolls wale tests bina chhota kiye `off` ko overflow karte hain.
- `n = 3` aur negative `k` wale tests `% size()` pakadte hain.
- `n = 1`, `n` ke multiples ke scrolls, aur scrolls se pehle aur baad ke changes wale tests edges check karte hain.
- 10^5 numbers aur lagbhag 9 · 10^4 chhote scrolls wala test asli rotation ka time khatam kar deta hai.

Copy karne laayak aadat: jab problem me koi fast trick ho, to slow, seedha version uske bagal me rakho. Chhote `n` aur dono signs ke random `k` wala ek chhota generator likho, dono programs ko 1000 aise inputs par chalao, aur outputs compare karo. Galat sign ya galat direction kuch seconds me dikh jaati hai, judge ke tumhara code dekhne se bahut pehle.

Aam galtiyan:

- `%` ko aise use karna jaise wo kabhi negative value nahi lautata.
- Saari `k` values pehle jodna aur aakhir me chhota karna.
- `size()` se `%` lena.
- Mapping me offset ghatane ki jagah jodna.
- `k` ko `int` me, ya `double` ke through padhna.
- Har scroll par array ko sach me ghumana.

Is chapter ke related problems: `clock-wrap-modulo` (ghadi par wahi `%` trap) aur `product-limit-check` (64-bit overflow).

Interview follow-ups:

- **Agar command sirf panels `l` se `r` ko scroll kare to?** Tab 1 offset kaafi nahi. Split aur merge wala balanced tree (treap) range ko kaat kar, ghuma kar, wapas O(log n) me laga deta hai.
- **Agar hume panels `l` se `r` ke numbers ka sum bhi chahiye to?** `l` aur `r` ko stored indexes par map karo. Range `b` ke 1 ya 2 tukde hai, to prefix sums (changes ke liye Fenwick tree ke saath) use O(log n) me jawab dete hain.
- **Agar aakhir me poora circle print karna ho to?** `i` ke liye 0 se `n - 1` tak `b[(i - off + n) % n]` print karo. 1 pass, O(n).
- **Agar alag sizes ke 2 circles wahi scroll commands share karein to?** Har circle ka 1 offset rakho, har ek apne size se chhota kiya hua.
- **Agar console me undo bhi ho, jo aakhri scroll cancel kare to?** Chhote kiye scrolls ka ek stack rakho. Undo aakhri wala 1, `s`, nikaalta hai aur `off = (off - s + n) % n` set karta hai. Change command bhi isi tarah undo ho sakta hai agar tum purani value aur uska index bhi push karo. Har undo O(1) hai.
- **C++ me `__int128` ke saath sirf ek baar chhota kyun na karein?** Yahan wo chalta hai: 10^23 128 bits me fit hota hai. Par wo slow hai, Java me nahi hai, aur asli rule chhupa deta hai, jo hai chalte-chalte chhota karna.

**Revision card:** data kabhi mat hilao; `off = ((off + k % n) % n + n) % n` (Java: `Math.floorMod`); panel `p` index `(p - 1 - off + n) % n` hai; har `k` jodne se pehle chhota karo; kabhi `size()` se `%` nahi; O(n + q).

**Circle hilane ki jagah 1 offset rakho, aur har scroll ko turant 0 se n - 1 me chhota karo: tab `%` kabhi negative nahi hota aur sum kabhi overflow nahi karta.**
