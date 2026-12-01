## Samasya

**Har board ke liye ek positive number `N` diya hai jisme 10^5 tak digits ho sakte hain, aur ek divisor `k` jo 3 ya 9 hai. 1 step me number 1 upar ya 1 neeche jaata hai. Kam se kam kitne steps me number `k` ka multiple banta hai, ye print karo.**

```
Input:
5
15 3
100 9
7 9
22 3
5 3

Output:
0
1
2
1
1
```

15 pehle se 3 ka multiple hai, to 0 steps. 100 1 step neeche 99 par jaata hai, jo 9 · 11 hai. 7 2 steps upar 9 par jaata hai. 22 1 step neeche 21 par jaata hai. 5 1 step upar 6 par jaata hai.

## Samasya samjho

Apne shabdon me: Ms. Iyer board par ek lamba number likhti hain aur `k` batati hain, jo hamesha 3 ya 9 hota hai. Student baar-baar 1 jod sakta hai ya 1 ghata sakta hai. Hume aise badlaavon ki sabse chhoti ginti chahiye jo `k` ke multiple par pahunchaaye. Number 0 bhi multiple gina jaata hai, aur kyunki `N` kam se kam 1 hai, neeche jaate hue multiple milne se pehle 0 ke neeche kabhi nahi jaana padta.

Jo phrases maayne rakhte hain:

- **"10^5 tak digits".** Ye poore statement ki sabse zaroori line hai. Ek `long long` lagbhag 9.2 · 10^18 tak ke numbers rakhta hai, jo sirf 19 digits hain. Hamare number me 10^5 digits ho sakte hain. Ise C++ ya Java ke kisi bhi built-in integer type me nahi rakha ja sakta. Ise text ki tarah hi rakhna hoga.
- **"`k` 3 ya 9 hai".** Koi bhi `k` nahi: sirf ye 2. Ye bada ishaara hai. 3 aur 9 theek wahi divisors hain jinke liye school ka purana rule "digits jodo" kaam karta hai.
- **"1 upar ya 1 neeche".** Hum dono disha me chal sakte hain. To jawab is par nirbhar hai ki `N` apne theek neeche wale multiple se aur theek upar wale multiple se kitna door hai.
- **"digits ki kul ginti zyaada se zyaada 10^5 hai".** Saare boards milkar zyaada se zyaada 10^5 digits. Hum har digit ko ek baar dekh sakte hain.

Remainder ko naam dete hain: `r = N mod k`, 0 se `k - 1` tak ka number. `N` ke theek neeche wala multiple `N - r` hai, jo `r` steps neeche hai. `N` ke theek upar wala multiple `N - r + k` hai, jo `k - r` steps upar hai. Koi bhi doosra multiple aur door hai. To jawab `min(r, k - r)` hai. Jab `r = 0`, ye 0 deta hai, jo sahi hai: `N` pehle se multiple hai.

`k = 9` ke liye har remainder ka formula ye raha:

| `r` | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| steps down | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| steps up | 0 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
| answer | 0 | 1 | 2 | 3 | 4 | 4 | 3 | 2 | 1 |

`k = 9` ke liye jawab kabhi 4 se zyaada nahi, aur `k = 3` ke liye kabhi 1 se zyaada nahi. Row "steps up" me `r = 0` ke neeche 0 hai, 9 nahi: jo number pehle se multiple hai use koi step nahi chahiye.

To poori samasya ye hai: us number ka `N mod k` nikaalo jo kisi integer type me fit nahi hota.

**Statement me chhupa ishaara.** 2 lines tool tay karti hain. "10^5 tak digits" kehti hai: number text hai, integer nahi. "`k` 3 ya 9 hai" kehti hai: digit sum use karo, kyunki ek number aur uske digits ka sum 3 ya 9 se divide karne par same remainder chhodte hain. Jab bhi tum huge number aur divisors 3 ya 9 dekho, number ko string ki tarah padho aur uske digits jodo.

> **Note:** "10^5 tak digits" jaisi limit value ki limit nahi hai. Ye text ki lambaai ki limit hai. Ek `long long` 18 digits tak ke har number ko rakhta hai, 19 digits ke sirf kuch ko, aur 20 ya zyaada ka kisi ko nahi, to statement keh raha hai ki ise string ki tarah padho.

## Hal tak pahuncho

**Pehla sawaal:** `N` ko kabhi banaye bina `N mod 9` kaise nikaalein? Pehle chhote examples par kaam karte hain, jahan hum seedhe division se check kar sakte hain.

**Example 1:** `N = 100`, `k = 9` → 1.

**Kyun ye example?** 100 = 9 · 11 + 1, to `r = 1`. Digits 1, 0 aur 0 hain, aur unka sum bhi 1 hai. Neeche wala multiple 99 hai, 1 step neeche. Upar wala multiple 108 hai, 8 steps upar. `min(1, 8) = 1`. Example dikhata hai ki neeche jaana upar jaane se chhota ho sakta hai.

**Example 2:** `N = 7`, `k = 9` → 2.

**Kyun ye example?** Yahan `r = 7`. Neeche 0 tak jaane me 7 steps lagte hain. Upar 9 tak jaane me `9 - 7 = 2` steps. To is baar upar jaana jeetta hai. 2 dishaayein sach me dono chahiye: Example 1 me neeche jeeta, yahan upar.

**Example 3:** `N = 22`, `k = 3` → 1.

**Kyun ye example?** 22 = 3 · 7 + 1, to `r = 1`, aur 2 + 2 = 4, aur 4 = 3 · 1 + 1. Digit sum same remainder 1 deta hai. Hum neeche 21 par jaate hain.

**Example 4:** `N = 999999999999999998`, `k = 9` → 1.

**Kyun ye example?** Isme 18 digits hain, to ye abhi bhi `long long` me fit hota hai, jiski sabse badi value 9223372036854775807 hai. Digit sum 17 · 9 + 8 = 161 hai, aur 161 = 9 · 17 + 8, to `r = 8` aur jawab `min(8, 1) = 1`: 1 step upar 10^18 par jao. Jo program `N` ko `long long` me padhta hai wo ise abhi bhi sahi karta hai. 1 digit aur, aur nahi karega.

**Example 5:** `N = 9223372036854775808`, `k = 9` → 1.

**Kyun ye example?** Ye sabse bade `long long` se theek 1 zyaada hai. Isme 19 digits hain. Digit sum 89 hai, aur 89 = 9 · 9 + 8, to `r = 8` aur jawab 1 hai. Hamare digit-sum method ke liye ye board Example 4 se mushkil nahi. Jo program `N` ko `long long` me rakhta hai, uske liye ye pehla board hai jo toot jaata hai.

**Digit sum kaam kyun karta hai?** Dekho ek digit ki keemat kya hai. 4725 me digit 7 ki keemat 7 · 100 hai. Ab 100 = 99 + 1, aur 99 9 ka multiple hai (aur 3 ka bhi). To 7 · 100 = 7 · 99 + 7, 9 se divide karne par 7 jitna hi remainder chhodta hai. Yahi baat 10 ki har power par lagti hai: 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, aur aage bhi. 10 ki har power "9 ka multiple, plus 1" hai. To kisi bhi position par har digit `d` utna hi remainder chhodta hai jitna `d` khud. Jodne par:

4725 = 4 · 1000 + 7 · 100 + 2 · 10 + 5 utna hi remainder chhodta hai jitna 4 + 7 + 2 + 5 = 18.

To `N mod 9 = (sum of digits) mod 9`, aur kyunki 9 3 ka multiple hai, `N mod 3 = (sum of digits) mod 3` bhi. Check: 4725 = 9 · 525, aur 18 = 9 · 2, dono ka remainder 0.

Isiliye statement sirf 3 aur 9 allow karta hai. `k = 7` ke liye rule fail hota hai: 14 7 ka multiple hai, par 1 + 4 = 5 nahi.

**Lalchaane wala galat mod.** Type karne ka sabse tez code ye hai: `N` ko `long long` me padho, `N % k` nikaalo, `min(r, k - r)` print karo. Ye saare samples pass karta hai, kyunki har sample number me zyaada se zyaada 18 digits hain. **Lekin ye galat jawab deta hai!** Ek hidden board me 25 digits ka number hai, ya 10^5 digits ka. `cin >> n` use rakh nahi sakta. C++ me read fail hota hai: `n` sabse bada `long long` ban jaata hai, stream failed state me chali jaati hai, aur file ka har agla read bhi fail hota hai. Program numbers print karta hai, par wo galat hain. Java me `Long.parseLong` exception phenkta hai, aur program crash hota hai. Python ka `int()` 25 digits sambhaal leta hai, par default se 4300 digits se lambi strings mana kar deta hai aur `ValueError` deta hai, to 10^5 digits wala board Python ko bhi crash karta hai.

### Brute force

Brute force wahi karta hai jo statement kehta hai, shabd-dar-shabd. Text ko asli integer me badlo (Python ye kar sakta hai jab hum `sys.set_int_max_str_digits(0)` se uski digit limit hata dete hain). Phir 0 steps, 1 step, 2 steps, aur aage try karo: pehle `d` par ruko jahan `N + d` ya `N - d` `k` ka multiple ho.

```
n = int(text)
d = 0
while not ((n + d) % k == 0 or (n - d >= 0 and (n - d) % k == 0)):
    d += 1
answer d
```

Ye definition se sahi hai, kyunki ye doori badhte order me check karta hai. `k = 9` ke liye ye `d` ki zyaada se zyaada 5 values try karta hai, to loop chhota hai. Slow hissa 10^5 digits ko integer me badalna aur use divide karna hai, jo Python kar sakta hai, par C++ aur Java big-number library ke bina nahi kar sakte. Brute force ko hum apne asli solution ko random boards par check karne ke liye use karte hain.

Python me bhi conversion se bachne ki ek doosri wajah hai. `m` digits ki string ko integer me badalne ka time `m` se tez badhta hai, kyunki har naya digit ek lagaataar bade hote number par kaam karta hai. `m` digits jodna theek `m` chhote steps leta hai. 10^5 digits ke liye yahan dono kaafi tez hain, par "jo nahi chahiye use convert mat karo" ki aadat limits badhne par kaam aati hai.

### Optimal

`N` ko string ki tarah padho. Uske digits jodo. Sum ka modulo `k` lo. Jawab `min(r, k - r)`.

```
for each board:
    read N as text, read k
    s = 0
    for each character ch of N: s += ch - '0'
    r = s % k
    print min(r, k - r)
```

**Proof.** Humne dikhaya ki `k = 3` aur `k = 9` ke liye `N mod k = s mod k`. Aur humne dikhaya ki `k` ka sabse paas wala multiple ya to `r` steps neeche hai ya `k - r` steps upar. Aur neeche ka koi bhi multiple kam se kam `r + k` steps door hai, aur aur upar ka koi bhi kam se kam `2k - r`. To `min(r, k - r)` sabse kam steps hain.

**`s` kitna bada ho sakta hai?** Har digit par zyaada se zyaada 9, aur zyaada se zyaada 10^5 digits: `s ≤ 9 · 10^5`. Ye `int` me fit hota hai. Phir bhi hum `s` ke liye C++ me `long long` aur Java me `long` use karte hain, kyunki iska kuch kharcha nahi aur limits kabhi badhein to ye bachaata hai.

**Ye kitna tez hai?** Digits par 1 pass: saare boards par zyaada se zyaada 10^5 additions.

**C++ details.** `string num; cin >> num >> k;` se padho. Ek `string` 10^5 characters ke liye badh jaati hai. Character ko uske digit me `ch - '0'` se badlo; character `'7'` ka code 55 hai, aur `'0'` ka code 48, to `'7' - '0'` 7 hai. `int(ch)` ya akela `ch` mat likho: wo code 55 deta hai, digit 7 nahi. `ios::sync_with_stdio(false)` use karo aur output 1 string me banao.

**Java details.** `BufferedReader` se lines padho aur `StringTokenizer` se todo. Number ko `String` ki tarah rakho aur `num.charAt(i) - '0'` use karo. Us par kabhi `Long.parseLong` ya `Integer.parseInt` mat chalao. Yahan `StreamTokenizer` bura choice hoga: wo numbers ko `double` ki tarah padhta hai, aur 10^5 digits ka number `Infinity` ban jaata hai.

**Python aur JavaScript.** Python me `sum(int(ch) for ch in num)` seedhe text par kaam karta hai, bina kisi limit ke. JavaScript me kabhi `Number(num)` mat likho: ek `Number` sirf lagbhag 15 ya 16 sahi digits rakhta hai, to lamba number round ho jaata hai. Har digit ke liye `num.charCodeAt(i) - 48` use karo. `BigInt(num)` bhi chalega, par wo slow hai aur zaroori nahi.

> **Note:** Jab number bahut lambi string ki tarah aaye, use convert mat karo. Poocho ki tumhe kaunsi property chahiye, yahan 3 ya 9 se remainder, aur use digits se ek-ek karke nikaalne ka tareeka dhoondho.

## Code likho

Type karne se pehle statement se ek checklist:

- Kya har language me `N` string ki tarah padha gaya hai?
- Kya hum har character ko `- '0'` se digit me badalte hain?
- Kya hum `min(r, k - r)` print karte hain, sirf `k - r` ya sirf `r` nahi?
- Kya har board ki 1 line hai, jisme sirf number hai?

[[code-tabs]]

Saare 5 versions number ko text ki tarah padhte hain aur use kabhi integer type me nahi badalte. C version use size 100005 ke `char` array me padhta hai, jo 10^5 digits aur aakhri zero byte ke liye kaafi hai.

## Jaancho aur seekho

Chalo code ko sample 1 par dekhte hain: 5 boards `15 3`, `100 9`, `7 9`, `22 3` aur `5 3`.

[[visual:board-steps-dry-run]]

15 ke liye digit sum 6 hai, 3 se remainder 0 hai, to 0 steps. 100 ke liye sum 1 hai, to `r = 1` aur `min(1, 8) = 1`. 7 ke liye `r = 7` aur `min(7, 2) = 2`. 22 ke liye sum 4 hai, `r = 1`, jawab 1. 5 ke liye `r = 2` aur `min(2, 1) = 1`. 5 jawab milte hain.

Pehle samples chalao. Wo `long long` ke saath bhi pass hote hain, to jaal ke baare me kuch saabit nahi karte. Phir haath se kuch boards check karo jo har galat idea ko todne ke liye chune gaye hain:

- `9223372036854775808 9`: sabse bade `long long` se 1 zyaada. Iska digit sum 89 hai, to `r = 8` aur jawab 1 hai. `long long` read yahan fail hota hai.
- `4 9`: `r = 4`, aur `min(4, 5) = 4`. Aur `5 9`: `r = 5`, `min(5, 4) = 4`. `k = 9` ke liye ye beech ke aas-paas ki 2 values hain.
- `100 9`: neeche jaana 1 step hai, upar jaana 8. Jo program sirf jodta hai wo 8 print karta hai.
- 5000 digits wala number: Python ka `int()` use mana karta hai.

Phir stress test: 1 se 30 digits wale bahut saare random boards par brute force vs hamara solution.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Saare 300 rounds match hue. Dhyaan do ki 19 se 30 digits wale boards is test me jaan-boojhkar hain: wo brute force ke liye kaafi chhote hain, aur `long long` todne ke liye kaafi lambe. Jab humne `./ref` ki jagah `long long` wala program rakha, wo pehle hi round me fail hua.

Time ke liye sabse bada input lagbhag 10^5 digits ka 1 board hai. Har version use second ke kuch sauven hisse me khatam karta hai: har digit par 1 addition.

> **Note:** Jis type se tum darte ho uski theek boundary test karo. `long long` ke liye wo 19 digits hai; Python ke `int()` ke liye 4301 digits; JavaScript `Number` ke liye 16 digits. Har boundary ke theek paar wala test bug ko turant pakadta hai.

**Time complexity:** har board par O(digits ki ginti), kul O(10^5).

**Space complexity:** O(digits ki ginti), 1 board ka text rakhne ke liye.

Dilchasp baatein:

- **Value kabhi nahi chahiye.** Hume sirf uska remainder chahiye, aur remainder digit sum me rehta hai.
- **10 ki har power "9 ka multiple, plus 1" hai.** Yahi ek baat poora proof hai, aur ye bhi batati hai ki rule 7 ke liye kyun fail hota hai.
- **2 dishaayein, 1 formula.** `min(r, k - r)` neeche aur upar dono jaana cover karta hai, aur `r = 0` par 0 deta hai.

Aam galtiyan:

- `N` ko `long long` ya `long` me, ya `double` me padhna.
- Digit ki jagah character code use karna: `ch - '0'` ki jagah `ch`.
- `k - r` print karna, jo `r = 0` par 0 ki jagah `k` hai, aur neeche jaana chhota ho tab bahut bada.
- Digit-sum rule ko 3 ya 9 ke alawa kisi divisor ke liye use karna.

**Ye problem jo jaal sikhata hai: huge number ko `long long` me padhna.** Samples me zyaada se zyaada 18 digits hain, to `long long` ke saath `cin >> n` sab pass kar leta hai. Ek hidden board me 10^5 digits hain: C++ me read fail hota hai aur har agli value kachra hai, Java me `Long.parseLong` exception phenkta hai, aur Python me `int()` 4300 se zyaada digits mana karta hai. Har submit se pehle sabse bade input ko type se compare karo: agar value me 18 se zyaada digits ho sakte hain, use string ki tarah padho aur digit-dar-digit kaam karo.

Related problems: is chapter ka `heavy-input-sum` bhi is baare me hai ki input ka size tay karta hai ki tum kaise padhoge, aur S3 ka pehle wala `digit-root-steps` yahi digit-sum tool use karta hai, un numbers par jo abhi 64 bits me fit hote hain.

Interview follow-ups:

- **Agar `k` 10^9 tak koi bhi number ho sake?** Digit sum ab kaam nahi karta. Text par Horner's rule use karo: har digit `d` ke liye, left se right, `r = (r · 10 + d) mod k`. `r · 10 + d` lagbhag 10^10 tak pahunch sakta hai, to `r` `long long` hona chahiye.
- **Agar `k` 2, 5 ya 10 ho?** Sirf aakhri digit maayne rakhta hai, kyunki 10 2, 5 aur 10 ka multiple hai. `N mod 10` khud aakhri digit hai.
- **Agar `k = 11`?** 10 ki har power baari-baari "11 ka multiple, plus 1 ya minus 1" hai. To digits ko right se +, -, +, - signs ke saath lo, aur ye alternating sum `N` jitna hi remainder 11 se chhodta hai.

**Giant number ko text ki tarah padho aur remainder uske digits se nikaalo: 3 aur 9 ke liye digit sum kaafi hai, aur `min(r, k - r)` paas wala multiple chunta hai.**
