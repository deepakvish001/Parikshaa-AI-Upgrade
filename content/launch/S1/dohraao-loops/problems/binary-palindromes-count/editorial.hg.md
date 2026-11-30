## Samasya

**Ambala me Ketan 1 se `n` tak ke har number ke liye 1 LED strip banata hai (1 ≤ n ≤ 2 × 10^5). Strip apna number binary me dikhati hai, shuru me bina zero ke: jalta lamp 1 hai aur bujha lamp 0. Strip mirror strip hai jab uska binary roop ulta padhne par same ho. Chhaapo ki kitni mirror strips hain.**

```text
Input:  10
Output: 5

Input:  100
Output: 19
```

Ye problem 2 loop ideas jodta hai jo tum pehle se jaante ho. Bahar wala loop 1 se `n` tak har `x` par jaata hai, "1 se n tak" wala ishaara jo `for` loop maangta hai. Andar wala loop digit loop hai, par base 2 me: `% 2` aakhri bit deta hai aur `/ 2` use hata deta hai. Naya hunar ye hai ki andar wale loop se ek naya number **banao**, ulta wala, aur phir use shuru wale number se milao. Iske liye shuru wala number surakshit rakhna padta hai, isliye andar wala loop ek copy par chalta hai.

## Samasya samjho

**Input.** 1 line jisme 1 number `n` hai. Starter me ye pehle se padha hua hai.

**Output.** 1 line jisme 1 number: 1 se `n` tak ke kitne `x` mirror numbers hain.

Chalo pehle dhyaan wale sawaal poochhte hain.

- "Shuru me bina zero" ka kya matlab hai? Binary roop apne pehle 1 se shuru hota hai. Isliye 6 ko 110 likhte hain, kabhi 0110 nahi. Sabse baayaan lamp hamesha jalta hai.
- Kya 1 mirror number hai? **Haan.** Uska binary roop bas 1 hai, aur 1 ulta bhi 1 hai.
- Kya hum 0 dekhte hain? **Nahi.** Strips 1 se `n` tak hain. 0 list me nahi hai.
- Kya koi even number mirror number ho sakta hai? **Nahi.** Even number bit 0 par khatam hota hai, par bit 1 se shuru hota hai. Ulta karne par wo 0 se shuru hota, isliye 2 sire alag hain.
- Ek number me kitne bits ho sakte hain? 2 × 10^5, 2^18 = 262144 se chhota hai, isliye har `x` me zyada se zyada 18 bits hain.

> **Note:** Base 10 me `x % 10` aakhri digit hai aur `x / 10` use hata deta hai. Base 2 me yahi idea 2 ke saath hai: `x % 2` aakhri bit hai (0 ya 1), aur `x / 2` use hata deta hai. 6 ke liye: `6 % 2 = 0`, phir `6 / 2 = 3`; `3 % 2 = 1`, phir `3 / 2 = 1`; `1 % 2 = 1`, phir `1 / 2 = 0`. Bits daayein se nikalte hain: 0, 1, 1.

## Hal tak pahuncho

Chalo chhote numbers se shuru karte hain aur unke bits ek table me likhte hain.

**Udaharan 1:** `n = 10` → `5`

Kyun ye example? Ye pehla sample hai. Ye itna chhota hai ki har binary roop haath se likha ja sake, aur ye dikhata hai ki kaun se numbers gine jaate hain.

| x | Binary | Ulta | Mirror? |
|---|---|---|---|
| 1 | 1 | 1 | haan |
| 2 | 10 | 01 | nahi |
| 3 | 11 | 11 | haan |
| 4 | 100 | 001 | nahi |
| 5 | 101 | 101 | haan |
| 6 | 110 | 011 | nahi |
| 7 | 111 | 111 | haan |
| 8 | 1000 | 0001 | nahi |
| 9 | 1001 | 1001 | haan |
| 10 | 1010 | 0101 | nahi |

5 numbers haan kehte hain: 1, 3, 5, 7 aur 9. Har even number nahi kehta, bilkul jaise humne tark diya.

Par program "bits likho aur ulta padho" text ki tarah nahi kar sakta: humare paas abhi strings ya arrays nahi hain. Humein ulta roop ek **number** ki tarah chahiye, sirf `% 2` aur `/ 2` se.

**Udaharan 2:** `x = 6` ke bits ulte karo

Kyun ye example? Ye dikhata hai ki ulta number kaise banta hai, aur number ke aakhir ke zeros ka kya hota hai.

Hum ek copy `m` ke bits daayein se lete hain aur har ek ko naye number `rev` ke daayein sire par rakhte hain. Base 10 me hum `rev * 10 + d` se digit aakhir me rakhte. Base 2 me ye `rev * 2 + bit` hai, kyunki 2 se guna karna har bit ko ek jagah baayein khiskaata hai aur daayein jagah banata hai.

| m | m % 2 (bit) | Baad me rev | m / 2 |
|---|---|---|---|
| 6 | 0 | 0 × 2 + 0 = 0 | 3 |
| 3 | 1 | 0 × 2 + 1 = 1 | 1 |
| 1 | 1 | 1 × 2 + 1 = 3 | 0 |

`rev = 3`, jo binary me 11 hai, yaani 011 jisme shuru ka zero gir gaya. Kyunki 3, 6 nahi hai, number 6 mirror number nahi hai. 6 ke aakhir ka zero ulte number ke shuru me bas gaayab ho jaata hai, isliye ulta number chhota hota hai. Isiliye even numbers kabhi match nahi hote: unke liye koi alag niyam nahi chahiye.

**Udaharan 3:** `x = 9` ke bits ulte karo

Kyun ye example? Ye ek mirror number hai jiske beech me zeros hain, to hum dekh sakte hain ki wo zeros bache rehte hain.

| m | m % 2 (bit) | Baad me rev | m / 2 |
|---|---|---|---|
| 9 | 1 | 0 × 2 + 1 = 1 | 4 |
| 4 | 0 | 1 × 2 + 0 = 2 | 2 |
| 2 | 0 | 2 × 2 + 0 = 4 | 1 |
| 1 | 1 | 4 × 2 + 1 = 9 | 0 |

`rev = 9`, bilkul `x` jaisa. To 9, jo 1001 hai, mirror number hai. Beech ke zeros bache rehte hain, kyunki unke baad ek 1 aata hai.

**Udaharan 4:** `x = 11`

Kyun ye example? Base 10 me 11 ulta padhne par same hai. Par uska binary roop 1011 hai, aur ulta wo 1101 hai, jo 13 hai. Isliye yahan 11 mirror number **nahi** hai. Ye example chetaata hai ki aadat se `% 10` se ulta mat karo.

**Humne kya seekha?**

1. Ek `x` jaanchne ke liye uske bits `rev = rev * 2 + m % 2` aur `m = m / 2` se `rev` me ulte karo, phir `rev == x` jaancho.
2. Ulta number ek copy `m` se banana chahiye, kyunki loop `m` ko 0 kar deta hai.
3. Jawab ek ginti hai, isliye `x` wala bahar ka loop har match par 1 jodta hai.

> **Note:** `rev` ko `x` se milao, jis number se tumne shuru kiya. Bit loop ke baad copy `m` hamesha 0 hoti hai. Agar tum `rev` ko `m` se milaoge, to kabhi kuch match nahi hoga.

**Observations.**

Chalo mirror numbers ko unke bits ki ginti se ginte hain.

| Bits | Mirror numbers | Kitne |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 11 | 1 |
| 3 | 101, 111 | 2 |
| 4 | 1001, 1111 | 2 |
| 5 | 10001, 10101, 11011, 11111 | 4 |
| 6 | 100001, 101101, 110011, 111111 | 4 |
| 7 | 1000001 se 1111111 | 8 |

Pehla aur aakhri bit dono 1 hone chahiye. Uske baad bits ka pehla aadha doosra aadha tay kar deta hai. Isliye ginti har 2 bits par doguni hoti hai: 1, 1, 2, 2, 4, 4, 8, 8, aur aise hi. Isse doosra sample samajh aata hai: 63 (6 bits) tak 1 + 1 + 2 + 2 + 4 + 4 = 14 hain. 64 se 100 tak 7 bits wale 5 aur hain: 65, 73, 85, 93 aur 99. Kul 19.

### Brute force

Ek insaan strip ko dono siron se dekh kar jaanchta hai: kya pehla lamp aakhri jaisa hai? Phir doosra aur doosra aakhri? Hum numbers ke saath bhi yahi kar sakte hain. Pehle `p` dhoondho, sabse oonche bit ki value, 1 se doguna karte hue. Phir value `p` wala bit `(x / p) % 2` hai, aur value `q` wala bit `(x / q) % 2` hai.

```text
READ n
count ← 0
FOR x FROM 1 TO n:
    p ← 1
    WHILE p × 2 ≤ x:
        p ← p × 2
    q ← 1
    same ← true
    WHILE q < p:
        IF (x div p) mod 2 ≠ (x div q) mod 2 THEN same ← false
        p ← p div 2
        q ← q × 2
    IF same THEN count ← count + 1
PRINT count
```

9 ke liye `p` 8 banta hai. Phir ye 8 aur 1 wale bits milata hai (dono 1), aur 4 aur 2 wale (dono 0). Phir `q = 4`, `p = 2` se neeche nahi hai, isliye ye rukta hai: 9 gina jaata hai.

Ye sahi hai aur hamare sochne ke tareeke ke paas hai. Par har number ke liye 2 andar wale loops chahiye, aur rukne ka niyam `q < p` ek se galat karna aasaan hai. Neeche wala ulta-karo-aur-milao tareeka sirf 1 andar wala loop maangta hai aur koi top bit nahi.

**Ek galat mod: base 10 me ulta karna.** Pichhle chapters ka digit loop `% 10` aur `/ 10` use karta hai, aur aadat use wapas le aati hai. Tab program 1 se 9, 11, 22 aur aise numbers ginta hai. `n = 10` ke liye ye 5 ki jagah 9 chhaapta hai. `%` aur `/` ka base sawaal ke base se milna chahiye.

### Optimal

Ek copy ke bits ulte karo, milao, aur gino.

```text
READ n
count ← 0
FOR x FROM 1 TO n:
    m ← x
    rev ← 0
    WHILE m > 0:
        rev ← rev × 2 + (m mod 2)
        m ← m div 2
    IF rev = x THEN count ← count + 1
PRINT count
```

Isme 3 chhote faisle maayne rakhte hain.

1. **`m ← x` aur `rev ← 0` bahar wale loop ke andar hain.** Har `x` ko apni copy aur naya ulta number chahiye. Agar `rev` sirf ek baar 0 hota, to 2 ke bits 1 ke ulte number me jud jaate, aur aise hi aage.
2. **Bit loop `m` badalta hai, kabhi `x` nahi.** C++, Java, C aur JavaScript me `x` bahar wale `for` loop ka counter hai. Agar bit loop `x` ko 0 tak divide kar de, to `x++` use phir 1 bana deta hai, loop hamesha 1 jaanchta rehta hai, aur program kabhi khatam nahi hota.
3. **Tulna `rev = x` hai.** Ye bina chhede `x` ko use karti hai.

**Ek aur galat mod: 0 se ginna.** Loop `for (x = 0; x <= n; x++)` 0 ko bhi jaanchta hai. 0 ke liye bit loop nahi chalta, isliye `rev` 0 rehta hai, jo `x` ke barabar hai. Tab 0 gina jaata hai, aur har jawab 1 zyada aata hai: `10` 6 deta hai.

> **Note:** Agar bahar wala loop khud likho, to uska pehla aur aakhri value jaancho: use 1 se shuru hona chahiye aur `n` ko shaamil karna chahiye. `n = 1` ka jawab 1 hai, aur `n = 2` ka bhi 1. Ye 2 chhote inputs 0 se shuruaat aur `n` se pehle rukna, dono pakad lete hain.

## Code likho

Submit karne se pehle ye list dekho.

- Kya bahar wala loop 1 se `n` tak chalta hai, dono shaamil?
- Kya `m = x` aur `rev = 0` bahar wale loop ke andar set hain?
- Kya andar ka step `rev = rev * 2 + m % 2`, phir `m = m / 2` hai, 2 ke saath, 10 nahi?
- Kya andar wala loop sirf `m` badalta hai?
- Kya jaanch `rev == x` hai, `rev == m` nahi?
- Kya ginti ek baar, bahar wale loop ke baad, chhapti hai?

**Kya `int` kaafi hai?** Haan. `n` zyada se zyada 2 × 10^5 hai. `rev` me `x` jitne hi bits hain, zyada se zyada 18, isliye wo 262144 se neeche rehta hai. Ginti zyada se zyada `n` hai.

**Kya Python me ye kaafi tez hai?** Bahar wala loop zyada se zyada 2 × 10^5 baar chalta hai, aur andar wala har number ke liye zyada se zyada 18 baar. Ye lagbhag 3.6 × 10^6 chhote steps hain, time limit ke kaafi andar. Tum even numbers chhod bhi sakte ho, kyunki wo kabhi match nahi hote, aur aadha kaam karo, par ye zaroori nahi.

**Apna code ek baar bolkar padho.** `x = 6` lo aur chalte hue har line bolo. "Copy 6 hai aur ulta 0. Aakhri bit 0 hai, to ulta 0 × 2 + 0 = 0, aur copy 3. Aakhri bit 1 hai, to ulta 1, aur copy 1. Aakhri bit 1 hai, to ulta 3, aur copy 0. Loop khatam. Kya 3, 6 ke barabar hai? Nahi." Agar tumhara code aakhir me "kya 3, 0 ke barabar hai?" bulwaye, to tum copy se mila rahe ho. Agar wo "copy 6 hai aur ulta 1" bulwaye, to ulta reset nahi hua.

[[code-tabs]]

## Jaancho aur seekho

Chalo pehle sample, `n = 10`, par code ka dry run karte hain.

[[visual:mirror-dry-run]]

| x | Binary | rev | rev = x? | Baad me count |
|---|---|---|---|---|
| 1 | 1 | 1 | haan | 1 |
| 2 | 10 | 1 | nahi | 1 |
| 3 | 11 | 3 | haan | 2 |
| 4 | 100 | 1 | nahi | 2 |
| 5 | 101 | 5 | haan | 3 |
| 6 | 110 | 3 | nahi | 3 |
| 7 | 111 | 7 | haan | 4 |
| 8 | 1000 | 1 | nahi | 4 |
| 9 | 1001 | 9 | haan | 5 |
| 10 | 1010 | 5 | nahi | 5 |

`x = 10` ke baad bahar wala loop khatam hota hai aur program 5 chhaapta hai. 2 ki powers dekho: 2, 4 aur 8 sab ulte hokar 1 bante hain, kyunki unke saare zeros aakhir me hain aur gaayab ho jaate hain.

Doosre sample, `n = 100`, ke liye wahi loop 63 tak 14 mirror numbers aur 100 tak 5 aur dhoondhta hai, aur 19 chhaapta hai.

**Haath se try karne ke liye aur tests.**

- `1` → 1 aur `2` → 1: sabse chhote inputs.
- `3` → 2: 1 aur 11.
- `4` → 2: 100 mirror number nahi hai.
- `11` → 5: 11 binary me 1011 hai, isliye wo nahi gina jaata, haalanki base 10 me wo mirror number hai.

**Humne kaise jaancha.** Hamara brute force har `x` ko binary me text ki tarah likhta hai aur text ko uske ulte se milata hai. Ye bits bilkul alag tareeke se leta hai, isliye ye ek achhi alag jaanch hai. Humne dono ko bahut se random `n` par, 2 ki powers aur unke padosiyon par, aur sabse bade `n` par chalaya. Wo hamesha milte hain.

**Time complexity (samay) kya hai?** Bahar wala loop `n` baar chalta hai. Andar wala loop `x` ke har bit ke liye ek baar chalta hai, zyada se zyada 18 baar. To kaam O(n × bits) hai, sabse bade `n` ke liye lagbhag 3.6 × 10^6 steps. Dono-sire wala brute force bhi O(n × bits) hai, par har number ko 2 andar wale loops chahiye, isliye wo lagbhag doguna kaam karta hai.

**Space complexity kya hai?** O(1): sirf `x`, `m`, `rev` aur `count`.

**Aam galtiyan.**

- `rev` ko copy `m` se milana, jo loop ke baad 0 hai.
- Bit loop me khud `x` ko divide karna, jo bahar wala loop tod deta hai.
- `% 10` aur `/ 10` use karna, jo decimal digits ulte karta hai.
- Bahar wala loop 0 se shuru karna, jo 0 ko gin leta hai.
- `rev = rev * 10 + m % 2` likhna, jo 2 bases mila deta hai.
- `rev = 0` sirf ek baar, bahar wale loop ke bahar, set karna.

> **Note:** Jaldi self-test ke liye `1`, `2`, `10` aur `11` chalao. Ye sabse chhota input, theek aakhir me ek even number, pehla sample, aur decimal mirror number wala jaal, sab cover karte hain.

**Dilchasp observations.**

- Har mirror number odd hai, kyunki uska aakhri bit uske pehle bit ke barabar hona chahiye, jo 1 hai.
- 2^k − 1 jaisa number, jo poora ones hai, hamesha mirror number hai: 1, 3, 7, 15, 31 aur aise hi.
- 2^k + 1 jaisa number, jo ek 1, phir zeros, phir ek 1 hai, bhi hamesha mirror number hai: 3, 5, 9, 17, 33 aur aise hi.

**Related problems.** `decimal-to-binary` bits usi `% 2` aur `/ 2` steps se leta hai. `palindromes-in-range` un numbers ko jaanchta hai jo base 10 me ulta padhne par same hain, usi "ulta karo aur milao" idea se. `ones-in-binary-total` bhi 1 se `n` tak har number par jaata hai aur uske bits par kaam karta hai.

**Interview follow-up.** Agar `n` 10^18 ho sakta, to? Har `x` par loop bahut dheema hota. Par bit lambai wali ginti ki table madad karti hai: `L` bits wala mirror number apne pehle aadhe se tay hota hai, isliye aise 2 ki power (`L` ka aadha, upar round karke, minus 1) hote hain. `n` ki lambai se chhoti har lambai ke liye ye ginti jodo, phir aakhri lambai ke wo mirror numbers gino jo `n` se upar nahi hain, `n` ka pehla aadha dekh kar. Isme sirf lagbhag 60 chhote steps lagte hain.

**Mirror numbers ginne ke liye `x` ko 1 se `n` tak chalao, ek copy ke bits `rev = rev * 2 + m % 2` aur `m = m / 2` se ulte karo, aur `x` tab gino jab `rev` bina chhede `x` ke barabar ho.**
