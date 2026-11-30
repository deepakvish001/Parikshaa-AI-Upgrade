## Samasya

**Tumhe `n` numbers milte hain. Unhe kisi bhi order me ek row me rakho, taaki ek ke baad ek likhne par sabse bada mumkin number bane. Wo number print karo, aur agar wo sirf zeros se bana ho to `0` print karo.**

```
Input:
5
7 76 709 8 7

Output:
87776709
```

8 pehle jaata hai, kyunki wo sabse bade digit se shuru hota hai. Phir 7 wale 2 cards, phir 76, phir 709. 7 76 se pehle kyun? Kyunki 7 phir 76 se 776 banta hai, aur 76 phir 7 se 767, aur 776 bada hai.

## Samasya samjho

Chalo task dheere padhte hain. Ye "bade se chhota sort karo" jaisa dikhta hai, par hai nahi.

- **Har number text ka ek tukda hai.** Hum numbers jodte nahi; unhe saath saath likhte hain. To unhe strings rakhna natural hai.
- **Jawab bahut bada hai.** Kul length 5 · 10^5 digits ho sakti hai. Koi `long long` use nahi rakh sakta. Hum jawab ek string ki tarah banate hain aur print karte hain.
- **Har order same length deta hai.** Saare orders same digits use karte hain, to har result me utne hi digits hain. Same length ki digits wali 2 strings me, dictionary order me badi string hi bada number hai. To yahan "sabse bada number" ka matlab "sabse badi string" hai.
- **Input me leading zeros nahi.** Koi number 0 se tabhi shuru hota hai jab wo khud 0 ho.
- **Saare zeros khaas case hai.** Agar har number 0 hai, to joda hua text `000…0` hai, aur number bas `0` hai.

Hal ka dhaancha:

```
read n numbers as strings -> sort them with the right rule -> join -> print, or print 0 if it starts with 0
```

> **Note:** "Sabse bada number" wali problems aksar ek string problem chhupaati hain. Jab har candidate ki length same ho, to numbers compare karna aur strings compare karna ek hi baat hai, aur strings kabhi overflow nahi hoti.

### Input ke sawaal

- Kitne numbers? **1 se 10^5 tak.**
- Kitne lambe ho sakte hain? **Har ek me kam se kam 1 digit, aur sab milakar zyada se zyada 5 · 10^5 digits.**
- Kya repeat ho sakte hain? **Haan**, jaise Example 1 ke 2 sevens.
- Kya koi number 0 ho sakta hai? **Haan.** 0 akela number hai jo digit 0 se shuru hota hai. Wo 0 na hone wale numbers me hamesha aakhir me jaata hai, kyunki r(0) = 0 sabse chhoti value hai, jaisa hum dekhenge.

### Output ke sawaal

- Kya print karna hai? **1 line: sabse bada number**, bina leading zeros ke. Agar har number 0 hai, to wo `0` hai.
- Kya jawab unique hai? **Haan.** Use dene wale kai orders ho sakte hain, par number khud unique hai.

Ab kaam pata hai. Chalo hal dhoondhte hain.

## Hal tak pahuncho

Chalo kuch chhoti rows haath se try karte hain.

**Example 1:** `7 76 709 8 7` → `87776709`.

**Kyun ye example?** Isme 3 numbers 7 se shuru hote hain: 7, 76 aur 709. Unka order hi poori mushkil hai. 7 pehle 76 se 776 banaam 767 deta hai. 76 pehle 709 se 76709 banaam 70976 deta hai. Saath hi, 8 sabse chhota number hai par pehle jaata hai. To na "chhota pehle" rule hai, na "lamba pehle".

**Example 2:** `4 42 45` → `45442`.

**Kyun ye example?** Ye plain string sorting ko pakadta hai. Text ki tarah bade se chhota sort karne par order 45, 42, 4 hai, jo 45424 deta hai. Par 45, 4, 42 45442 deta hai, jo bada hai. 4 ko 45 aur 42 ke beech jaana hai, kyunki 4 phir 42 se 442 banta hai aur 42 phir 4 se 424.

**Example 3:** `0 0 0` → `0`.

**Kyun ye example?** Har order text `000` deta hai. Number ki tarah wo 0 hai, aur output `0` hona chahiye, `000` nahi.

Har baar humne asal me kya tay kiya? Humne **2 numbers** dekhe aur poocha: kaun pehle jaayega? Aur dono try karke jawab diya: a phir b likho, b phir a likho, aur bada rakho. Isse har jodi ke liye ek rule milta hai: **a b se pehle jaata hai jab a + b > b + a**, jahan + ka matlab hai "saath saath likhna".

Par kya jodiyon ka rule kaafi hai? 2 cheezein check karni hain. Pehli, rule ek asli order hona chahiye, taaki sort use use kar sake. Doosri, sorted order sabse achha order hona chahiye, sirf har jodi ke liye achha nahi. Hum dono check karenge.

Observations:

- Rule a + b ko b + a se compare karta hai. Dono ki length |a| + |b| hai, to unhe strings ki tarah compare karna numbers ki tarah compare karna hai.
- Agar a + b = b + a, to 2 numbers kisi bhi order me ja sakte hain: result same hai.
- Jawab 0 se tabhi shuru hota hai jab pehla number 0 ho, aur ye tabhi hota hai jab har number 0 ho.

### Brute force

Har order try karo, jodo, aur sabse badi string rakho.

```
best = ""
for each order p of the n numbers:
    s = join(p)
    if s > best: best = s
print "0" if best starts with "0" else best
```

Ye saaf taur par sahi hai, kyunki ye har order dekhta hai. Par n! orders hain. n = 10 ke liye ye 3,628,800 orders hain, aur n = 10^5 ke liye ye number kisi bhi cheez se bahut aage hai. Ye sirf bahut chhote tests check karne ke kaam ka hai.

### Optimal

**Rule ek comparator ki tarah.** C++ me sabse chhota version ek lambda hai:

```cpp
sort(nums.begin(), nums.end(), [](const string& a, const string& b) {
    return a + b > b + a;
});
```

`sort` poochta hai "kya `a` `b` se strictly pehle jaata hai?", aur lambda dono jodi hui strings banakar aur compare karke jawab deta hai. Phir hum sorted strings jodte hain aur print karte hain, ya agar result 0 se shuru ho to `0` print karte hain.

**Ye strict weak ordering kyun hai?** Asli idea ye hai. a + b ko ek number ki tarah padho: wo a · 10^|b| + b hai, kyunki a ke baad b likhne se a |b| digits baayein khisak jaata hai. To

a + b > b + a
⇔ a · 10^|b| + b > b · 10^|a| + a
⇔ a · (10^|b| − 1) > b · (10^|a| − 1)
⇔ a / (10^|a| − 1) > b / (10^|b| − 1).

Aakhri kadam dono sides ko 2 positive numbers 10^|a| − 1 aur 10^|b| − 1 se divide karta hai. Ab har number s ko value r(s) = s / (10^|s| − 1) do. Is value ka ek pyaara matlab hai: ye decimal **0.sss…** hai, s hamesha ke liye dohraaya hua. Jaise r(76) = 76 / 99 = 0.7676…, r(7) = 7 / 9 = 0.777…, aur r(709) = 709 / 999 = 0.709709….

To hamara rule "a + b > b + a" bilkul "r(a) > r(b)" hai: hum real numbers ko bade se chhota sort kar rahe hain. Real numbers ko > se compare karna irreflexive aur transitive hai, aur 2 numbers theek tab tie hote hain jab unki r values barabar hon. Ye strict weak ordering hai, to `sort` ise safely use kar sakta hai. Example 1 me r(8) = 0.888…, r(7) = 0.777…, r(76) = 0.7676… aur r(709) = 0.709709…, jo order 8, 7, 7, 76, 709 hai.

Chalo beech wali line ko 7 aur 76 par test karte hain, sirf poore numbers ke saath. a = 7 me 1 digit hai aur b = 76 me 2. Left side 7 · (100 − 1) = 693 hai. Right side 76 · (10 − 1) = 684 hai. 693 > 684, to 7 pehle jaata hai, jo 776 > 767 se milta hai. Brute force bilkul yahi poore number wala check use karta hai, to wo hamare rule ko ek doosre tareeke se check karta hai, strings ki jagah numbers ke saath.

Ties sach me hote hain. r(12) = 12 / 99 aur r(1212) = 1212 / 9999 = 12 / 99. Aur sach me 12 + 1212 = 121212 = 1212 + 12. Aisi jodi ke liye dono order same text dete hain, to ties jawab kabhi nahi badalte.

> **Note:** Jo rule sirf jodiyan compare kare wo apne aap order nahi hota. "a + b > b + a" sanyog se ek order hai, aur iska proof 0.sss… wali value hai. Interview me batao ki tumhara comparator transitive kyun hai; yahi sawaal andaaze ko solution se alag karta hai.

**Sorted order sabse achha kyun hai?** Exchange argument use karo. Koi bhi order lo, aur maan lo 2 padosi x aur y ke liye x + y < y + x. Unhe swap karo. Unse pehle ka hissa aur baad ka hissa nahi hilta, aur beech ka hissa bada ho jaata hai, to poora number bada ho jaata hai. To sabse achhe order me aisi koi jodi nahi: har padosi jodi ke liye r(x) ≥ r(y). Ye bilkul hamare rule se sorted order hai, aur saare sorted orders same text dete hain, kyunki ties kisi bhi taraf ja sakte hain. To sorted order sabse achha hai.

**Java: wahi rule ek `Comparator` ki tarah.**

```java
Arrays.sort(nums, (a, b) -> (b + a).compareTo(a + b));
```

`compareTo` negative hota hai jab left side chhoti ho. Yahan left side b + a hai, to result theek tab negative hai jab a + b badi string ho, yaani jab a ko pehle jaana chahiye. 2 sides jaan boojh kar badli gayi hain: ye comparator isi tarah "bada pehle" kehta hai. Hamara reference wahi rule ek chhote method `order(a, b)` ki tarah likhta hai jo −1, 0 ya 1 return karta hai.

**Python aur JavaScript.** Python ka `sort` key leta hai, comparator nahi, to hum compare function ko `functools.cmp_to_key` me lapet dete hain. Function a + b aur b + a banata hai aur −1, 0 ya 1 return karta hai. JavaScript ka `sort` compare function seedha leta hai. Dono me strings character codes se compare hoti hain, aur digits ke liye wo numeric order hai.

**Strings banaye bina compare karna.** `a + b > b + a` har comparison ke liye 2 nayi strings banata hai. Yahan ye theek hai, par hamare C++ aur Java references isse bachte hain. a + b ki jagah i `a[i]` hai jab tak i < |a|, aur uske baad `b[i − |a|]`. b + a ki jagah i bhi aise hi banti hai. Hum i ko 0 se chalate hain aur pehle farak par ruk jaate hain. Zyada tar comparisons kuch digits ke baad ruk jaate hain, aur kuch copy nahi hota.

Chalo ise 76 banaam 709 par chalate hain. 2 jodi hui strings 76709 aur 70976 hain, aur hum unhe kabhi banate nahi. Jagah 0 par dono 7 dete hain. Jagah 1 par a + b 6 deta hai, 76 ka 2nd digit, aur b + a 0 deta hai, 709 ka 2nd digit. 6 > 0, to hum ruk jaate hain: 76 pehle jaata hai. 5 me se sirf 2 jagahein padhi gayi. 10^5 digits wale number ko chhote number se compare karne par walk aksar utni hi jaldi rukti hai, isiliye lambe tests fast chalte hain.

Chalo rule ko Example 2 par check karte hain. 4 aur 42 ke liye: 442 > 424, to 4 pehle jaata hai. 4 aur 45 ke liye: 445 < 454, to 45 pehle jaata hai. 42 aur 45 ke liye: 4245 < 4542, to 45 pehle jaata hai. Sorted order 45, 4, 42 hai, aur jawab 45442 hai. Sahi.

Ab lalchane wale galat mod.

Pehla galat mod hai strings ko bade se chhota sort karke jodna. 9, 5, 3 jaise numbers ke liye ye sahi dikhta hai. **Lekin ye galat jawab deta hai!** 3 aur 30 lo. Text ki tarah "30" > "3", kyunki "3" "30" ka prefix hai, to sort 30 ko pehle rakhta hai aur 303 banata hai. Par 330 bada hai. Example 2 me ye tareeka 45442 ki jagah 45424 deta hai. Plain text order kuch nahi batata ki ek number ko doosre ke saath jodne par kya hota hai.

Doosra galat mod hai value se sort karna, sabse bada pehle. 9 aur 10 ke saath ye 10 ko pehle rakhta hai aur 109 banata hai, par 910 bada hai. Lamba number aage zyada kaam ka nahi; pehle digits sabse zyada maayne rakhte hain.

Teesra galat mod hai zeros bhool jaana. Order sahi hai, par `0 0 0` ke liye joda hua text `000` hai. Output number hona chahiye, `0`. Jodne ke baad ek check ise theek karta hai: agar pehla character 0 hai, to 0 print karo.

> **Note:** C++ me `a + b > b + a` likho, kabhi `>=` nahi. `>=` ke saath 2 barabar numbers dono ek doosre se "pehle" jaate, jo strict weak ordering ko todta hai. Tab `sort` array ke bahar padh sakta hai, aur bahut saare barabar numbers ke saath ye crash kar sakta hai.

## Code likho

Pehle sanity checks:

- Kya numbers strings ki tarah rakhe hain, kabhi `int` ya `long long` me convert nahi kiye?
- Kya comparator theek tab "a pehle" kehta hai jab a + b badi string ho, aur `>` use karta hai, `>=` nahi?
- Kya jawab 1 string me banakar ek baar print hota hai?
- Agar jawab ka pehla character 0 hai, kya hum ek akela 0 print karte hain?
- Kya ek akela number chalta hai, akela number 0 bhi?

[[code-tabs]]

Andar kaunsa sort chalta hai, isse sahi hone par farak nahi padta. C++ `sort` ek introsort hai, ek quick sort jo bura chalne par heap sort par switch karta hai. Objects par Java ka `Arrays.sort` aur Python ka `sort` merge par based aur stable hain. Ye sab hamare comparator se bas sawaal poochte hain, aur kyunki rule strict weak ordering hai, sab aisa order dete hain jiska joda hua text same hai.

C++ aur Java solutions ka dhaancha same hai: strings padho, a + b banaam b + a wale rule se sort karo, jodo, aur saare zeros wala case theek karo. Dono 2 jodi hui strings ko jagah jagah compare karte hain, unhe banaye bina. C solution saare numbers 1 bade buffer me padhta hai aur har ek ke liye ek pointer aur ek length rakhta hai; uska `qsort` compare function 2 jodi hui strings par usi tarah chalta hai aur −1, 0 ya 1 return karta hai.

## Jaancho aur seekho

Chalo Python reference ko Example 1 par chalate hain aur dekhte hain numbers ka padhna, sort, aur jodna.

[[visual:concat-dry-run]]

5 numbers 7, 76, 709, 8 aur 7 ki tarah padhe jaate hain. Sort unhe 8, 7, 7, 76, 709 ki tarah rakhta hai, 0.888…, 0.777…, 0.777…, 0.7676… aur 0.709709… ka order. Jodne par wo 87776709 dete hain. Ye 0 se shuru nahi hota, to jaisa hai waisa print hota hai.

**Time complexity:** sort O(n log n) comparisons karta hai. Ek comparison me zyada se zyada |a| + |b| digit steps lagte hain, aur aksar bahut kam, kyunki wo pehle farak par ruk jaata hai. Java aur Python jaise merge par based sorts me har number lagbhag log2(n) comparisons me hissa leta hai, to kul kaam lagbhag O(L log n) hai, jahan L ≤ 5 · 10^5 kul length hai: lagbhag 10^7 digit steps. Jodna O(L) hai.

**Space complexity:** strings aur jawab ke liye O(L).

Dilchasp observations:

- **Rule tukdon ko context me compare karta hai.** Hum kabhi nahi poochte "kaunsa number bada hai"; hum poochte hain "2 ka kaunsa order bada hai".
- **0.sss… sab samjha deta hai.** Ye jodi ke rule ko ek real number key me badal deta hai, jo prove karta hai ki order transitive hai aur dikhata hai ki ties kab hote hain.
- **Same length strings ko numbers bana deti hai.** a + b aur b + a ki length hamesha barabar hai, to string comparison safe hai.

Humne kaise test kiya:

- Brute force bahut chhote tests par har order try karta hai, aur thode bade chhote tests par rule ka exact poore number wala check use karta hai.
- Prefixes se bhare tests, jaise 9, 98, 989, 1, 10, 101, plain string sorting ko pakadte hain.
- 9 aur 10 jaise tests value se sort karne ko pakadte hain.
- Jin tests me har number 0 hai, ya zyada tar, wo gayab `0` check ko pakadte hain.
- 10^5 digits wale kuch numbers ke tests check karte hain ki lambi strings bina slow hue sambhli jaati hain.

Aam galtiyan:

- Strings ko plain text ki tarah bade se chhota sort karna.
- Numeric value se sort karna.
- `0` ki jagah `000` print karna.
- Jawab ko number me convert karna, jo 5 · 10^5 digits nahi rakh sakta.
- C++ comparator me `>=` likhna.

Is chapter ke related problems: `custom-alphabet-order` (strings par ek aur comparator) aur `sort-by-absolute` (aisa comparator jiska pehla level ek calculate ki hui value hai).

Interview follow-ups:

- **Agar sabse chhota number chahiye?** a + b < b + a use karo. Zeros ka dhyan rakho: 0 aur 5 ke saath sabse chhota number 5 hai, 05 likha hua, to shayad leading zeros hatane padein, ya statement ko batana hoga ki kaise print karna hai.
- **Agar n me se theek k numbers use karne hain?** Ab ye sirf sorting problem nahi: tum ye bhi chunte ho ki kaunse numbers. Sorted order phir bhi batata hai ki chune hue numbers kaise lagane hain.
- **Kya bina divide kiye prove kar sakte ho ki 2 numbers tie hain?** Haan: a + b = b + a theek tab jab a aur b dono ek hi chhoti string ke repeats hon, jaise 12 aur 1212.
- **Number ki jagah order khud kaise print karoge?** Sorted strings ke beech spaces ke saath print karo. Agar kuch numbers tie hain, jaise 12 aur 1212, to kai orders sahi hain, to checker ko unme se koi bhi maanna hoga.
- **Agar numbers negative ho sakte hain?** Sawaal badal jaata hai, kyunki beech me minus sign number nahi hai. Statement ko pehle naye rules dene honge.

**Revision card:** numbers ko strings rakho, "a pehle b se jab a + b > b + a" se sort karo (strict weak ordering, kyunki ye 0.aaa… ko 0.bbb… se compare karta hai), jodo, aur agar result 0 se shuru ho to 0 print karo.

**2 tukdon ko dono order me compare karo aur behtar rakho; jab wo jodi wala rule transitive ho, to library sort sabse achha order deta hai.**
